import { cache } from 'react';
import { allPerfumes, collections } from '@/content/collections';
import { posts } from '@/content/journal';
import { notes } from '@/content/notes';
import { moving, original, pages } from '@/content/pages';
import { db } from './db';

// The words of the website: what was saved in the admin panel, or the text in the content folder.
// content: { _id: 'page home', ...fields }, { _id: 'journal' or 'notes', items }, { _id: 'collections', men: {...}, ... }
const saved = cache(async () => Object.fromEntries((await db().collection('content').find().toArray()).map(({ _id, ...d }) => [_id, d])));

export const getPage = cache(async (id) => {
  const p = { ...original(id), ...(await saved())['page ' + id] };
  // A section that is added to the website later shows up at the end.
  if (p.order) { const ids = moving(pages[id]).map((x) => x.id); p.order = [...p.order.filter((x) => ids.includes(x)), ...ids.filter((x) => !p.order.includes(x))]; }
  return p;
});
export const allPosts = async () => (await saved()).journal?.items || posts;
export const getPosts = cache(async () => (await allPosts()).filter((p) => !p.hidden));
export const allNotes = async () => (await saved()).notes?.items || notes;
export const getNotes = cache(async () => (await allNotes()).filter((n) => !n.hidden));
export const getCollections = cache(async () => { const s = (await saved()).collections || {}; return collections.map((c) => ({ ...c, ...s[c.slug] })); });
export const getAll = async () => ({ ...allPerfumes, ...(await saved()).collections?.all });
