#!/usr/bin/env bash
# Prepares the server once. Safe to run again. Run as root:
#   ALLOW_INDEXING=true bash deploy/setup.sh cavinza.in website cavinza.143-244-141-17.sslip.io
# The last name is optional: a test link that shows the same site and stays out of Google.
# It only adds things named cavinza. Nothing that belongs to another site is changed.
set -euo pipefail
HOST=${1:?address of the site}; BRANCH=${2:-main}; TEST=${3:-}; HERE=$(cd "$(dirname "$0")" && pwd)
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

SITE=/etc/nginx/sites-available/cavinza; LIVE=/etc/letsencrypt/live
# A plain domain also gets its www name, which leads to the address without www.
case $HOST in *.*.*) WWW= ;; *) WWW=www.$HOST ;; esac
plain() { echo "server { listen 80; listen [::]:80; server_name $*; location /.well-known/acme-challenge/ { root /opt/cavinza/acme; } location / { return 301 https://\$host\$request_uri; } }"; }
secure() { cat <<NGINX
server {
  listen 443 ssl http2; listen [::]:443 ssl http2;
  server_name $1;
  ssl_certificate $LIVE/$2/fullchain.pem;
  ssl_certificate_key $LIVE/$2/privkey.pem;
  include /etc/letsencrypt/options-ssl-nginx.conf;
  server_tokens off;
  add_header Strict-Transport-Security "max-age=15552000" always;
$3
}
NGINX
}
pages="  client_max_body_size 200k;
  gzip on; gzip_vary on; gzip_proxied any; gzip_comp_level 5; gzip_types text/css application/javascript application/json application/xml image/svg+xml text/plain text/x-component;
  proxy_http_version 1.1;
  proxy_set_header Host \$host;
  proxy_set_header X-Forwarded-Proto https;
  proxy_set_header X-Forwarded-For \$remote_addr;
  proxy_set_header X-Real-IP \$remote_addr;
  location = /admin/upload { client_max_body_size 9m; proxy_pass http://127.0.0.1:$PORT; }
  location / { proxy_pass http://127.0.0.1:$PORT; }"
# Uses a new nginx file only if nginx accepts it. Otherwise the last one stays.
use() {
  if [ -f "$SITE" ]; then cp "$SITE" "$SITE.last"; fi
  cat > "$SITE"; ln -sfn "$SITE" /etc/nginx/sites-enabled/cavinza
  if nginx -t 2>/dev/null; then systemctl reload nginx; return; fi
  nginx -t || true
  if [ -f "$SITE.last" ]; then mv "$SITE.last" "$SITE"; else rm -f /etc/nginx/sites-enabled/cavinza "$SITE"; fi
  echo "nginx did not accept the new settings, so nothing was changed"; exit 1
}
if [ ! -f "$LIVE/$HOST/fullchain.pem" ]; then
  { if [ -f "$SITE" ]; then cat "$SITE"; fi; plain $HOST $WWW; } > /tmp/cavinza-nginx; use < /tmp/cavinza-nginx; sleep 2
  certbot certonly --webroot -w /opt/cavinza/acme --cert-name "$HOST" -d "$HOST" ${WWW:+-d "$WWW"} --non-interactive --deploy-hook "systemctl reload nginx"
fi
{
  plain $HOST $WWW $TEST
  secure "$HOST" "$HOST" "$pages"
  if [ -n "$WWW" ]; then secure "$WWW" "$HOST" "  return 301 https://$HOST\$request_uri;"; fi
  if [ -n "$TEST" ]; then secure "$TEST" "$TEST" "  add_header X-Robots-Tag noindex always;
$pages"; fi
} > /tmp/cavinza-nginx; use < /tmp/cavinza-nginx; rm -f /tmp/cavinza-nginx
install -m 755 "$HERE/update.sh" /usr/local/bin/cavinza-update
echo "Server ready. Now run: cavinza-update force"
