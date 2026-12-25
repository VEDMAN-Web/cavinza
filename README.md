# Cavinza

Online perfume shop for Cavinza, Vapi. Next.js on Node.js, with MongoDB.

## Run it

```
cp .env.example .env.local
npm install
npm run seed      # adds the perfumes to MongoDB, safe to repeat
npm run dev       # http://localhost:3000
npm test
```

`npm run build` reads the perfumes from MongoDB, so the database must be running and seeded first.

## Where things are

| Folder | What is in it |
| --- | --- |
| `app` | One folder per page, and the two order forms under `app/api` |
| `components` | Parts of the pages |
| `content` | Text for collections, note guides, journal, questions and policies |
| `data/products.json` | The perfumes that `npm run seed` adds |
| `lib` | Database, order rules, SEO, perfume colours |

Text in `content` and `data` can hold links written as `[words](/address)`.

## Orders

Orders are saved in the `orders` collection. `npm run orders` lists them, and `npm run orders -- CVZ1024 packed` moves one to a new step.

## Admin panel

The panel is at `/admin`. It covers today's work, orders, perfumes, all pages and guides of the website, settings and the people who can sign in.

```
npm run admin:owner -- name@example.com
```

This makes the person an owner and prints a one-time link, valid for 24 hours, where they choose a password. Run it again for a new link if an owner is locked out. Owners add everybody else on the People screen.

| Collection | What is in it |
| --- | --- |
| `people` | Email, role (`owner` or `staff`) and the password hash |
| `sessions` | Hash of each sign in, removed by MongoDB after 14 days |
| `content` | The words and pictures of the pages, guides, note guides and collections. Read them with `lib/content.js`. Anything not saved yet comes from the files in `content` |
| `settings` | `shop` holds the settings and `pages` the text of the help pages. Read both with `getSettings()` from `lib/settings.js` |

A perfume with `hidden: true` must not be shown or sold. Uploaded bottle pictures are in `MEDIA_DIR` and in the `photos` field of a perfume, and are served at `/media/<file>`. Back up that folder together with the database.

The web server in front of the app must pass the visitor's address in `x-real-ip` and keep the `Host` header, because the sign in limit and the origin check use them. It must also allow uploads of 9 MB to `/admin/upload`.
## Server

`deploy/setup.sh` prepares the server once and `cavinza-update` puts the newest version live. The site keeps out of Google until `ALLOW_INDEXING=true` is set, which should only happen on the real domain.
