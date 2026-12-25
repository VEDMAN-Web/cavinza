// One entry per collection page. `gender` or `family` decides which perfumes are listed.
// Text may contain links written as [words](/address).
export const collections = [
  {
    slug: 'men', gender: 'him', chip: 'For him', name: 'Perfume for men',
    intro: 'Clean bergamot for the office, dark woods for the evening and warm spice for every wedding in between. These are the perfumes we suggest first when somebody asks us for a scent for him.',
    heading: 'How to choose a perfume for a man',
    body: [
      'Start with where he spends his day. If it is an office, a classroom or a clinic, [Blue Velvet](/perfumes/blue-velvet) is clean and polite in close company. If his best hours begin after eight, look at [Midnight Reign](/perfumes/midnight-reign) for spice or [Dark Atelier](/perfumes/dark-atelier) for smooth [oud](/perfume-notes/oud).',
      'For a big occasion, [Valore](/perfumes/valore) has lavender, tobacco leaf and vanilla, and it looks after a suit or a sherwani equally well. If he likes sweet things and says he does not, [Nocturnal Essences](/perfumes/nocturnal-essences) will settle the argument with toffee and cardamom.',
    ],
    title: 'Perfume for Men: Fresh, Woody and Spicy EDP | Cavinza',
    description: 'Eau de parfum for men, from crisp bergamot for work to oud, tobacco and spice for the evening. Compare notes and order your 50 ml bottle online.',
  },
  {
    slug: 'women', gender: 'her', chip: 'For her', name: 'Perfume for women',
    intro: 'Roses with the windows open, jasmine at dusk, and vanilla that stays close to the skin. Perfumes for women, from soft and everyday to gloriously dressed up.',
    heading: 'How to choose a perfume for a woman',
    body: [
      'Think of the flowers first. [Rose Mist](/perfumes/rose-mist) is a single dewy [rose](/perfume-notes/rose), light enough for a summer morning. [Floreille](/perfumes/floreille) is a whole bouquet, led by gardenia and [jasmine](/perfume-notes/jasmine). [Solstice](/perfumes/solstice) sets orange blossom beside cool lavender, and it goes from desk to dinner.',
      'If she prefers something sweet, [Sweet Reveria](/perfumes/sweet-reveria) is all marshmallow and strawberry, and it makes a cheerful gift. For evenings, [Twilight Kiss](/perfumes/twilight-kiss) is soft almond and cocoa, while [Rush Hour](/perfumes/rush-hour) brings peach, patchouli and a little noise.',
    ],
    title: 'Perfume for Women: Floral and Sweet EDP | Cavinza',
    description: 'Rose, jasmine, peach and soft vanilla. Explore Cavinza eau de parfum for women and find an everyday favourite or a scent for special evenings.',
  },
  {
    slug: 'unisex', gender: 'any', chip: 'Unisex', name: 'Unisex perfume',
    intro: 'Some scents do not care who wears them. These sit comfortably on anyone, which also makes them the easiest perfumes to share, to borrow and to give.',
    heading: 'Why unisex perfume makes sense',
    body: [
      'A rose does not know who is wearing it, and neither does sandalwood. The split between his and hers is mostly about packaging. If two of you share a shelf, one bottle of [Vermillion](/perfumes/vermillion) or [Desert Angel](/perfumes/desert-angel) will serve both, and each of you will smell a little different in it.',
      'For daytime, [Soul Line](/perfumes/soul-line) is calm iris and juniper, and [Salt & Solace](/perfumes/salt-and-solace) is sea air and sage. For celebrations, choose [Aurelia](/perfumes/aurelia) with [saffron](/perfume-notes/saffron) and rose, or [Purple Euphoria](/perfumes/purple-euphoria) with orange and oud.',
    ],
    title: 'Unisex Perfume Anyone Can Wear | Cavinza',
    description: 'Unisex perfumes that suit everyone, from sea salt and sage to saffron, rose and oud. Easy to share and easy to gift in 50 ml bottles.',
  },
  {
    slug: 'warm', family: 'Warm', chip: 'Warm', name: 'Warm and spicy perfume', mood: 'Warm and spicy', mind: 'spice, amber, dates and slow evenings', icon: 'cinnamon',
    intro: 'Cinnamon, saffron, dates and amber. Warm perfumes glow in the evening and feel generous around people, so save them for dinners, festivals and cooler nights.',
    heading: 'When to wear a warm perfume',
    body: [
      'Warm notes are heavy, so they rise slowly and stay. That is a gift in December and a burden in May. Wear them after sunset, indoors, or in the months when you reach for a shawl. [Desert Angel](/perfumes/desert-angel) with dates and cinnamon is the easiest place to begin.',
      'Spice is only one kind of warmth. [Aurelia](/perfumes/aurelia) finds it in [saffron](/perfume-notes/saffron) and [amber](/perfume-notes/amber), [Valore](/perfumes/valore) in tobacco leaf, and [Vermillion](/perfumes/vermillion) in rose with a pinch of cinnamon. If you want it bold, [Midnight Reign](/perfumes/midnight-reign) will oblige.',
    ],
    title: 'Warm and Spicy Perfume: Amber, Cinnamon | Cavinza',
    description: 'Warm perfumes with cinnamon, saffron, dates and amber for evenings, weddings and winter. Read the notes, see when to wear each one and choose yours.',
  },
  {
    slug: 'fresh', family: 'Fresh', chip: 'Fresh', name: 'Fresh perfume', mood: 'Fresh and clean', mind: 'citrus, sea air and early mornings', icon: 'lime',
    intro: 'Bergamot, grapefruit, sea salt and sage. Fresh perfumes stay comfortable in the heat, which makes them the easiest choice for Indian summers, work and travel.',
    heading: 'Fresh perfume for hot weather',
    body: [
      'Heat makes every perfume louder. Fresh notes are light to begin with, so they stay pleasant at forty degrees, in a lift, on a train and in a meeting. [Salt & Solace](/perfumes/salt-and-solace) was made for this weather, with sea salt, sage and grapefruit.',
      'If you want one bottle for the whole year, [Blue Velvet](/perfumes/blue-velvet) adds sandalwood and vanilla to its citrus and holds up in winter too. [Soul Line](/perfumes/soul-line) is the quietest, [Rose Mist](/perfumes/rose-mist) is for people who like flowers, and [Solstice](/perfumes/solstice) carries on into the evening.',
    ],
    title: 'Fresh Perfume for Summer and Everyday Wear | Cavinza',
    description: 'Fresh perfumes with bergamot, sea salt, sage and grapefruit that stay comfortable in Indian heat. Find an easy scent for work, travel and summer.',
  },
  {
    slug: 'floral', family: 'Floral', chip: 'Floral', name: 'Floral perfume', mood: 'Floral', mind: 'rose, jasmine and flowers after rain', icon: 'peony',
    intro: 'Rose, jasmine, neroli and orange blossom. Some of our florals are dewy and light, others are full and romantic, and each one is built around flowers you will recognise.',
    heading: 'Finding your flower',
    body: [
      'Most people have a flower they return to. If yours is mogra, look for [jasmine](/perfume-notes/jasmine) in [Twilight Kiss](/perfumes/twilight-kiss) and [Floreille](/perfumes/floreille). If it is gulab, [Rose Mist](/perfumes/rose-mist) keeps it simple and [Aurelia](/perfumes/aurelia) dresses it in saffron for a wedding.',
      'Florals change character with the company they keep. Fruit makes them playful, as in [Rush Hour](/perfumes/rush-hour) and [Sweet Reveria](/perfumes/sweet-reveria). Lavender makes them crisp, as in [Solstice](/perfumes/solstice). Smell two side by side and you will quickly know which way you lean.',
    ],
    title: 'Floral Perfume: Rose, Jasmine, Gardenia | Cavinza',
    description: 'Floral eau de parfum with rose, jasmine, gardenia and orange blossom. From light and dewy to full and romantic, find the flower that suits you.',
  },
  {
    slug: 'woody', family: 'Woody', chip: 'Woody', name: 'Woody perfume', mood: 'Woody', mind: 'cedar, sandalwood, oud and vetiver', icon: 'wood',
    intro: 'Cedar, sandalwood, oud and vetiver. Woody perfumes are calm and confident, and they have a quiet way of making simple clothes feel more considered.',
    heading: 'A short guide to woods',
    body: [
      'Cedar is dry and clean, like a sharpened pencil. [Sandalwood](/perfume-notes/sandalwood) is creamy and soft. [Oud](/perfume-notes/oud) is deep and resinous, and a little goes a long way. Most woody perfumes use two or three together, so notice which one you smell last, because that is the one you will live with.',
      'For daytime wood, try [Soul Line](/perfumes/soul-line) or [Blue Velvet](/perfumes/blue-velvet). For the evening, [Dark Atelier](/perfumes/dark-atelier) is smooth and dry, [Purple Euphoria](/perfumes/purple-euphoria) is bright and dramatic, and [Vermillion](/perfumes/vermillion) wraps its sandalwood in rose.',
    ],
    title: 'Woody Perfume: Oud, Cedar and Sandalwood | Cavinza',
    description: 'Calm, confident woody perfumes with cedar, sandalwood, vetiver and oud. Read the notes, see when to wear each one and choose your bottle.',
  },
  {
    slug: 'sweet', family: 'Sweet', chip: 'Sweet', name: 'Sweet perfume', mood: 'Sweet', mind: 'marshmallow, vanilla and praline', icon: 'marshmallow',
    intro: 'Marshmallow, praline, toffee and vanilla. Sweet perfumes are friendly and hard to dislike, so they are a safe and happy choice when you are buying a gift.',
    heading: 'How sweet is too sweet?',
    body: [
      'Sweetness works when something pulls against it. In [Desert Angel](/perfumes/desert-angel) it is spice. In [Nocturnal Essences](/perfumes/nocturnal-essences) it is suede and cardamom. In [Sweet Reveria](/perfumes/sweet-reveria) it is lemon and freesia, which keep the marshmallow light enough for daytime.',
      'If you like your sweetness soft, [Twilight Kiss](/perfumes/twilight-kiss) has almond and cocoa and sits close to the skin. If you like it with flowers, go for [Floreille](/perfumes/floreille) or [Rush Hour](/perfumes/rush-hour). Use one spray fewer than usual in summer, since heat turns the sugar up.',
    ],
    title: 'Sweet Perfume: Vanilla, Marshmallow, Toffee | Cavinza',
    description: 'Sweet perfumes with marshmallow, praline, toffee and vanilla for women, men and everyone. Friendly scents that make easy gifts, in 50 ml bottles.',
  },
];

export const allPerfumes = {
  name: 'All Cavinza perfumes',
  intro: 'Every eau de parfum we make, from bright citrus to deep oud. Filter by the person you are buying for or by the kind of scent you enjoy, and open any bottle to read its notes in full.',
  heading: 'How to choose from the collection',
  lead: 'Think about when you will wear it before you think about the notes. Heat makes perfume louder, so [fresh](/perfumes/fresh) and [floral](/perfumes/floral) scents are comfortable from breakfast to sunset, while [warm](/perfumes/warm) and [woody](/perfumes/woody) ones come alive once the air cools down.',
  body: [
    'If you wear perfume to work, stay close to citrus, sage and clean musk. [Blue Velvet](/perfumes/blue-velvet) and [Soul Line](/perfumes/soul-line) are both easy company, and two sprays on the neck are plenty. For weddings, festivals and long dinners, choose amber, oud, saffron or vanilla, because these heavier notes hold their own around food and flowers.',
    'Buying for somebody else? Notice what they already enjoy. A person who loves desserts will usually like dates and vanilla in [Desert Angel](/perfumes/desert-angel), and a person with a garden will be happy with [Rose Mist](/perfumes/rose-mist). When you cannot decide, the [scent finder](/scent-finder) takes three answers and gives you one suggestion.',
  ],
  title: 'Buy Perfume Online: All Eau de Parfums | Cavinza',
  description: 'See every Cavinza perfume in one place. Filter by man, woman or unisex and by warm, fresh, floral, woody or sweet notes, then find your 50 ml bottle.',
};

export const collectionBySlug = Object.fromEntries(collections.map((c) => [c.slug, c]));
export const families = collections.filter((c) => c.family);
export const people = collections.filter((c) => c.gender);
export const inCollection = (p, c) => (c.gender ? p.gender === c.gender : p.families.includes(c.family));
