#!/usr/bin/env bash
# Prepares the server once. Safe to run again. Run as root:
#   bash deploy/setup.sh cavinza.143-244-141-17.sslip.io website
# It only adds things named cavinza. Nothing that belongs to another site is changed.
set -euo pipefail
HOST=${1:?address of the site}; BRANCH=${2:-main}; HERE=$(cd "$(dirname "$0")" && pwd)
PORT=4630; DB_PORT=27023

id cavinza >/dev/null 2>&1 || useradd --system --create-home --home-dir /opt/cavinza --shell /usr/sbin/nologin cavinza
install -d -o cavinza -g cavinza /opt/cavinza /opt/cavinza/releases
install -d /opt/cavinza/acme
install -d -o mongodb -g mongodb /var/lib/cavinza /var/lib/cavinza/db
install -d -o cavinza -g cavinza /var/lib/cavinza/media # pictures uploaded in the admin panel

cat > /etc/cavinza.env <<ENV
MONGODB_URI=mongodb://127.0.0.1:$DB_PORT
MONGODB_DB=cavinza
SITE_URL=https://$HOST
ALLOW_INDEXING=${ALLOW_INDEXING:-false}
PORT=$PORT
BRANCH=$BRANCH
MEDIA_DIR=/var/lib/cavinza/media
ENV
chown root:cavinza /etc/cavinza.env; chmod 640 /etc/cavinza.env

cat > /etc/systemd/system/cavinza-db.service <<UNIT
[Unit]
Description=MongoDB for the Cavinza website
After=network.target
[Service]
User=mongodb
ExecStart=/usr/bin/mongod --dbpath /var/lib/cavinza/db --port $DB_PORT --bind_ip 127.0.0.1 --wiredTigerCacheSizeGB 0.25 --quiet
Restart=always
LimitNOFILE=64000
[Install]
WantedBy=multi-user.target
UNIT
cat > /etc/systemd/system/cavinza.service <<UNIT
[Unit]
Description=Cavinza website
After=network.target cavinza-db.service
Wants=cavinza-db.service
[Service]
User=cavinza
WorkingDirectory=/opt/cavinza/live
EnvironmentFile=/etc/cavinza.env
Environment=NODE_ENV=production NODE_OPTIONS=--max-old-space-size=384
ExecStart=/opt/node24/bin/node node_modules/next/dist/bin/next start -H 127.0.0.1 -p $PORT
Restart=always
RestartSec=2
NoNewPrivileges=true
ProtectSystem=full
PrivateTmp=true
[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable -q --now cavinza-db
systemctl enable -q cavinza

SITE=/etc/nginx/sites-available/cavinza
plain="server { listen 80; listen [::]:80; server_name $HOST; location /.well-known/acme-challenge/ { root /opt/cavinza/acme; } location / { return 301 https://\$host\$request_uri; } }"
reload() { if nginx -t 2>/dev/null; then systemctl reload nginx; else rm -f /etc/nginx/sites-enabled/cavinza; echo "nginx did not accept the new site, so it was left out"; nginx -t; exit 1; fi; }
if [ ! -f "/etc/letsencrypt/live/$HOST/fullchain.pem" ]; then
  echo "$plain" > $SITE; ln -sfn $SITE /etc/nginx/sites-enabled/cavinza; reload
  certbot certonly --webroot -w /opt/cavinza/acme -d "$HOST" --non-interactive --deploy-hook "systemctl reload nginx"
fi
cat > $SITE <<NGINX
$plain
server {
  listen 443 ssl http2; listen [::]:443 ssl http2;
  server_name $HOST;
  ssl_certificate /etc/letsencrypt/live/$HOST/fullchain.pem;
  ssl_certificate_key /etc/letsencrypt/live/$HOST/privkey.pem;
  include /etc/letsencrypt/options-ssl-nginx.conf;
  server_tokens off;
  client_max_body_size 200k;
  gzip on; gzip_vary on; gzip_proxied any; gzip_comp_level 5; gzip_types text/css application/javascript application/json application/xml image/svg+xml text/plain text/x-component;
  add_header Strict-Transport-Security "max-age=15552000" always;
  proxy_http_version 1.1;
  proxy_set_header Host \$host;
  proxy_set_header X-Forwarded-Proto https;
  proxy_set_header X-Forwarded-For \$remote_addr;
  proxy_set_header X-Real-IP \$remote_addr;
  location = /admin/upload { client_max_body_size 9m; proxy_pass http://127.0.0.1:$PORT; }
  location / { proxy_pass http://127.0.0.1:$PORT; }
}
NGINX
ln -sfn $SITE /etc/nginx/sites-enabled/cavinza; reload
install -m 755 "$HERE/update.sh" /usr/local/bin/cavinza-update
echo "Server ready. Now run: cavinza-update force"
