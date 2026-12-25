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

## Server

`deploy/setup.sh` prepares the server once and `cavinza-update` puts the newest version live. The site keeps out of Google until `ALLOW_INDEXING=true` is set, which should only happen on the real domain.
