// Colours and floating ingredient pictures for each perfume.
export const TINTS = {
  pink: ['#FAD3DD', '#FDE6D8', '#EFDDF8'], lilac: ['#DFD2F8', '#F8DCEA', '#DCE6FB'], sky: ['#CFE2FA', '#E8E0FA', '#FBE6EC'],
  butter: ['#FBE8B8', '#FDDFCF', '#FBE6EE'], peach: ['#FCDBC2', '#FAEBC9', '#F8D9E0'],
};
export const tint = (name) => ({ '--h1': TINTS[name][0], '--h2': TINTS[name][1], '--h3': TINTS[name][2] });
export const icon = (k) => 'g g-' + k;

const SPOTS = [[-172, -92, 92, -14, 1, 1], [170, -118, 84, 12, 1.3, 1], [-196, 52, 72, 18, 0.7, 1], [188, 34, 94, -10, 1.1, 1], [-138, 146, 96, 8, 1.7, 5], [146, 150, 82, -16, 1.6, 5], [-84, -196, 56, 20, 0.4, 1], [92, -204, 50, -24, 0.5, 1]];
export const DAY_SPOTS = [[-150, -66, 100, -12, 1, 1], [152, -78, 96, 10, 1.2, 1], [-132, 88, 84, 14, 1.5, 3], [138, 84, 90, -14, 1.4, 3], [-64, -138, 48, 20, 0.5, 1]];
export const cloud = (keys, spots = SPOTS) => spots.map(([x, y, s, r, z, l], i) => ({
  cls: icon(keys[i % keys.length]),
  style: { '--x': x, '--y': y, '--s': s, '--r': r, '--z': z, '--l': l, '--dl': (i * 0.035).toFixed(3) + 's', ...(z < 0.6 && { '--bl': '1.5px' }) },
}));
export const keysOf = (p) => [...p.look.top, ...p.look.heart, ...p.look.base];

export const FAMILY = {
  Warm: ['Warm and spicy', 'spice, amber, dates and slow evenings', 'warm'],
  Fresh: ['Fresh and clean', 'citrus, sea air and early mornings', 'fresh'],
  Floral: ['Floral', 'rose, jasmine and flowers after rain', 'floral'],
  Woody: ['Woody', 'cedar, sandalwood, oud and vetiver', 'woody'],
  Sweet: ['Sweet', 'marshmallow, vanilla and praline', 'sweet'],
};
export const WHO = { him: ['Him', 'men'], her: ['Her', 'women'], any: ['Anyone', 'unisex'] };
export const WHEN = { day: 'Every day', eve: 'Evenings', occ: 'Big occasions' };

// Perfumes of one family, the ones that lead with it first.
export const inFamily = (list, f) => list.filter((p) => p.families.includes(f)).sort((a, b) => (b.families[0] === f) - (a.families[0] === f));

// How well a perfume fits the three scent finder answers.
export const fit = (p, { g, w, f }) =>
  (f && p.families[0] === f ? 5 : f && p.families.includes(f) ? 3 : 0) +
  (g && p.gender === g ? 3 : g && p.gender === 'any' ? 1.5 : 0) +
  (w && p.wear === w ? 2 : 0);
export const ranked = (list, answers) => [...list].sort((a, b) => fit(b, answers) - fit(a, answers));
