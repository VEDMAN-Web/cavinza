// The words and pictures of every page that can be changed in the admin panel.
// Each part has fields written as key: [kind, label, text on the website until somebody changes it].
// Kinds: line (one line), text (may hold links), list (headings with a text), picture, perfume.
const search = (title, description) => ({ id: 'search', name: 'In Google', fields: { title: ['title', 'Google title', title], description: ['about', 'Google description', description] } });
const image = (name, alt, k = 'pic') => ({ [k]: ['picture', 'Picture', name], [k + 'Alt']: ['line', 'What the picture shows', alt] });

export const pages = {
  home: { name: 'Home page', path: '/', about: 'Every section of the first page. Hide, move or rewrite each one', sort: true, parts: [
    { id: 'families', name: 'Scent families', fields: {
      famH: ['line', 'Heading', 'Which one is calling your name?'],
      famP: ['text', 'Text', 'Every Cavinza scent belongs to a family. Start with the one you already love, whether that is clean citrus, fresh flowers or warm spice, and you will find your next favourite sitting close by.'],
      fact1: ['line', 'First small line, beside the bottle', 'Eau de parfum, 50 ml bottles'], fact2: ['line', 'Second small line, beside the pin', 'Try before you buy in Vapi'], fact3: ['line', 'Third small line, beside the message', 'Order help on WhatsApp'] } },
    { id: 'day', name: 'One perfume through the day', fields: {
      star: ['perfume', 'Perfume', 'desert-angel'],
      dayP: ['text', 'Text', 'A perfume changes as you wear it. Drag the pearl to move through the evening, and watch how it unfolds from the first spray to the next morning.'],
      day1: ['line', 'First moment', 'First spray'], day1P: ['text', 'What happens then', 'The first few minutes. Bright, dry spice that catches attention without shouting, like opening a tin of whole cinnamon.'],
      day2: ['line', 'Second moment', 'After ten minutes'], day2P: ['text', 'What happens then', 'The main character. Sticky dates and praline turn soft and creamy as tuberose blooms, and this is the part people lean in for.'],
      day3: ['line', 'Third moment', 'The next morning'], day3P: ['text', 'What happens then', 'The memory. Vanilla and tonka bean wrap around myrrh and amberwood, and stay close to the skin long after the evening ends.'] } },
    { id: 'people', name: 'For him, for her, for anyone', fields: {
      whoH: ['line', 'Heading', 'Perfume for him, for her, for anyone'],
      whoP: ['text', 'Text', 'We sort our perfumes to make choosing easier, never to set rules. If a scent makes you stand a little taller, it is yours. These three collections are simply a good place to begin.'],
      men: ['line', 'Men, name', 'Perfume for men'], menP: ['line', 'Men, short line', 'Woods, spice and bright citrus'], menPic: ['perfume', 'Men, bottle', 'midnight-reign'],
      women: ['line', 'Women, name', 'Perfume for women'], womenP: ['line', 'Women, short line', 'Flowers, fruit and soft vanilla'], womenPic: ['perfume', 'Women, bottle', 'twilight-kiss'],
      unisex: ['line', 'Unisex, name', 'Unisex perfume'], unisexP: ['line', 'Unisex, short line', 'Scents that suit absolutely anyone'], unisexPic: ['perfume', 'Unisex, bottle', 'vermillion'] } },
    { id: 'finder', name: 'Scent finder', fields: {
      finH: ['line', 'Heading', 'Not sure? Three questions, one perfume.'],
      finP: ['text', 'Text', 'Buying a fragrance online is hard when you cannot smell it. Tell us who it is for, when it will be worn and what you are drawn to, and we will match you with the Cavinza perfume that fits best.'],
      finB: ['button', 'Button', 'Start the scent finder'], finQ: ['line', 'Question above the bubbles', 'What are you drawn to?'] } },
    { id: 'gift', name: 'Gift box', fields: {
      giftH: ['line', 'Heading', 'A perfume gift box, chosen by you'],
      giftP: ['text', 'Text', 'Pick any three perfumes and we will place them together in a blush box with the goldfish queen on the lid. Add a few words of your own, and it is ready for a birthday, a wedding or a quiet thank you.'],
      giftB: ['button', 'Button', 'Build a gift box'], ...image('scene-gift', 'Blush Cavinza gift box holding three perfumes', 'giftPic') } },
    { id: 'visit', name: 'Visit the shop', fields: {
      visH: ['line', 'Heading', 'Visit our perfume shop in Vapi'],
      visP: ['text', 'Text', 'Scent is personal, so come and try it on your own skin. Every perfume is on the counter at Shop 22, Royal Millenium, near Royal Village, Kunta, and there is no hurry to decide.'],
      visB: ['button', 'Button', 'Plan a visit'], ...image('scene-collection', 'The Cavinza perfume collection', 'visPic') } },
    { id: 'journal', name: 'From the journal', fields: {
      jouH: ['line', 'Heading', 'From the journal'],
      jouP: ['text', 'Text', 'Short, useful reads on choosing perfume, wearing it well in Indian weather and making every bottle last. They are written in plain words, with no fragrance jargon left unexplained.'] } },
    { id: 'questions', name: 'First five questions', fields: {
      queH: ['line', 'Heading', 'Good to know before you buy'],
      queP: ['text', 'Text', 'The questions people ask most before they choose a perfume. If yours is not here, send us a message and a real person will reply.'] } },
    { id: 'news', name: 'News or an offer', off: true, fields: {
      newH: ['line', 'Heading', 'Something new from Cavinza'],
      newP: ['text', 'Text', 'Use this space for a new perfume, a festival offer or a date to remember. It stays hidden until you switch it on.'],
      newB: ['button', 'Button', 'See all perfumes'], newTo: ['address', 'Where the button goes', '/perfumes'], ...image('scene-trio', 'Three Cavinza perfumes', 'newPic') } },
    search('Cavinza | Luxury Eau de Parfum Made to Be Remembered', 'Shop Cavinza perfumes for men and women, from warm spice to clean citrus. 50 ml eau de parfum, gift boxes and a shop to visit in Vapi, Gujarat.')] },

  gifts: { name: 'Gift boxes', path: '/gifts', about: 'The page where people build a box of three', parts: [
    { id: 'top', name: 'Top of the page', fields: {
      h: ['line', 'Heading', 'Perfume gift box, chosen by you'],
      p1: ['text', 'First text', 'Three perfumes, one blush box and a note in your own words. Mix scents for a couple, choose three moods for one person, or build a small collection for somebody who has just moved into a new home.'],
      p2: ['text', 'Second text', 'There are no fixed sets here. Pick any three bottles below, and the box fills up as you go. You pay for the perfumes you choose, and you can change your mind at any point before you check out.'],
      ...image('scene-gift', 'Blush Cavinza gift box holding three perfumes') } },
    { id: 'tips', name: 'Advice', fields: {
      h2: ['line', 'Heading', 'Choosing perfume for someone else'],
      p3: ['text', 'Text', 'It is easier than it sounds. You do not need to know their favourite brand, only a little about how they live. These pointers will take you most of the way, and our [gift guide](/journal/choose-perfume-as-a-gift) covers the rest.'],
      tips: ['list', 'tip', [
        ['Look at their clothes', 'People who love bright colours usually enjoy [floral](/perfumes/floral) and [sweet](/perfumes/sweet) scents. People who live in navy, black and grey tend to be happier with [woods](/perfumes/woody), spice and amber.'],
        ['Think about their day', 'Someone in meetings from nine to six will get more use out of a fresh perfume such as [Blue Velvet](/perfumes/blue-velvet). Someone who goes out every weekend will thank you for something deeper and warmer.'],
        ['Mix the box', 'One fresh, one floral and one warm perfume will cover almost any taste. Try [Salt & Solace](/perfumes/salt-and-solace), [Floreille](/perfumes/floreille) and [Desert Angel](/perfumes/desert-angel) together.'],
      ]] } },
    search('Perfume Gift Box: Choose Any Three | Cavinza', 'Build a perfume gift box with any three Cavinza eau de parfums and your own note. A lovely present for birthdays, weddings and festivals.')] },

  'our-story': { name: 'Our story', path: '/our-story', about: 'Who you are, the goldfish queen and what you care about', parts: [
    { id: 'top', name: 'Top of the page', fields: {
      h: ['line', 'Heading', 'The goldfish who became a queen'],
      p1: ['text', 'First text', 'Every Cavinza bottle carries the same face: a goldfish with a crown, a string of pearls and a perfume bottle of her own. She is graceful, a little proud, and she never enters a room unnoticed. She is also exactly how we want you to feel when you wear one of our perfumes.'],
      p2: ['text', 'Second text', 'A goldfish is a small creature that looks as though it was dipped in gold. We liked that idea. You do not need a big occasion or a big budget to carry yourself like royalty. Sometimes it takes nothing more than two sprays before you leave the house.'] } },
    { id: 'care', name: 'What you care about', fields: {
      h2: ['line', 'Heading', 'What we care about'],
      p3: ['text', 'Text', 'We are a young perfume house from Vapi, in the south of Gujarat, and we like to keep things simple. Three ideas guide every perfume that we put our name on.'],
      care: ['list', 'idea', [
        ['A mood, before a formula', 'Each scent starts with a moment, such as a desert evening, a flower stall or the first rain. The notes are chosen to bring that moment back. If it does not feel like anything, it does not go into a bottle.'],
        ['Plain words', 'Perfume is full of language that makes people feel left out. We tell you what a scent smells like, when it works best and who tends to enjoy it, in the way we would explain it to a friend. Our [note guides](/perfume-notes) are a good example.'],
        ['Try it first', 'Nobody should have to guess. [Our counter in Vapi](/perfume-shop-vapi) is open for you to smell every perfume on paper and on skin, take a walk, come back and decide. There is no pressure to buy anything.'],
      ]] } },
    { id: 'bottles', name: 'The bottles', fields: {
      h3: ['line', 'Heading', 'One family, two bottles'],
      p4: ['text', 'Text', 'Some of our perfumes live in a square glass bottle with a cream and gold cap, like [Desert Angel](/perfumes/desert-angel) and [Midnight Reign](/perfumes/midnight-reign). The others stand in a slim round bottle, topped with a glossy black sphere like a pearl from the deep, like [Sweet Reveria](/perfumes/sweet-reveria). Each label has its own colour, so you can find your favourite on the shelf without reading a word.'],
      ...image('scene-trio', 'Midnight Reign, Desert Angel and Sweet Reveria by Cavinza') } },
    search('Our Story: The Goldfish Queen of Perfume | Cavinza', 'Meet the crowned goldfish on every Cavinza bottle, and read what guides our perfumes, made in Vapi for people who like to leave an impression.')] },

  'perfume-shop-vapi': { name: 'Visit the shop', path: '/perfume-shop-vapi', about: 'For people who want to come and smell the perfumes', parts: [
    { id: 'top', name: 'Top of the page', fields: {
      h: ['line', 'Heading', 'Perfume shop in Vapi, Gujarat'],
      p1: ['text', 'Text', 'Come and smell every Cavinza perfume in one place. You will find us at Shop 22 in Royal Millenium, close to Royal Village in Kunta, a short drive from both Vapi and Daman.'],
      ...image('scene-collection', 'The full Cavinza perfume collection') } },
    { id: 'visit', name: 'Address and visit', fields: {
      p2: ['text', 'Text under the address', 'Please call before you set out, so that we can confirm the opening hours for the day and keep your favourites ready on the counter.'],
      h2: ['line', 'Heading', 'What to expect when you visit'],
      p3: ['text', 'First text', 'Tell us what you usually wear, or simply what you are in the mood for. We will start you on paper strips, narrow it down to two or three, and then try those on your skin, because that is the only test that counts.'],
      p4: ['text', 'Second text', 'Your nose gets tired after four or five perfumes, so take your time. Step outside, have a glass of water and come back. If you are choosing a gift, we can pack [three bottles into one box](/gifts) while you write the note. To plan ahead, read through [all our perfumes](/perfumes) and bring a short list.'] } },
    search('Perfume Shop in Vapi, Gujarat | Cavinza, Kunta', 'Try every Cavinza perfume at Shop 22, Royal Millenium, near Royal Village, Kunta, Vapi. Call us for directions and the opening hours of the day.')] },

  'perfume-notes': { name: 'Shop by note', path: '/perfume-notes', about: 'The page above all the note guides', parts: [
    { id: 'top', name: 'Words on the page', fields: {
      h: ['line', 'Heading', 'Shop perfume by note'],
      p1: ['text', 'Text', 'A note is a single smell inside a perfume. If you already know that you love rose, or that vanilla always wins, start here and we will show you every bottle that has it.'],
      h2: ['line', 'Second heading', 'How to use notes when you shop'],
      p2: ['text', 'Second text', 'Notes tell you what is inside, and the order tells you when you will smell it. Our guide to [top, heart and base notes](/journal/perfume-notes-explained) explains it in two minutes. If you would rather answer questions than read, open the [scent finder](/scent-finder).'] } },
    search('Perfume Notes Guide: Oud, Rose, Vanilla and More', 'Shop perfume by note. Plain guides to vanilla, sandalwood, rose, jasmine, oud, saffron, amber and lavender, with every Cavinza scent that uses them.')] },

  journal: { name: 'Journal', path: '/journal', about: 'The page above all the guides', parts: [
    { id: 'top', name: 'Words on the page', fields: {
      h: ['line', 'Heading', 'The Cavinza journal'],
      p1: ['text', 'Text', 'Honest, practical reading about perfume. How to pick one, how to wear it in the heat, how to read a label, and how to choose a scent for somebody you love.'] } },
    search('Perfume Guides and Tips in Plain Words | Cavinza', 'Simple guides on making perfume last, reading notes, choosing gifts, layering scents and what to wear to work and weddings, written for Indian weather.')] },

  'scent-finder': { name: 'Scent finder', path: '/scent-finder', about: 'The lines beside the three questions', parts: [
    { id: 'top', name: 'Beside each question', fields: {
      help1: ['text', 'Who is this perfume for?', 'There are no wrong answers here. Choose the person who will be wearing it most often, and we will take care of the rest.'],
      help2: ['text', 'When will you wear it?', 'Perfume behaves differently through the day. Light scents love the morning, and richer ones wake up after dark.'],
      help3: ['text', 'What are you drawn to?', 'Go with your first instinct. Think of a smell that always makes you slow down and breathe in a little deeper.'] } },
    search('Perfume Quiz: Find Your Signature Scent | Cavinza', 'Not sure which perfume to buy? Answer three quick questions about who, when and what you love, and we will match you with one Cavinza perfume.')] },

  contact: { name: 'Contact', path: '/contact', about: 'How people can reach you', parts: [
    { id: 'top', name: 'Words on the page', fields: {
      h: ['line', 'Heading', 'Talk to us'],
      p1: ['text', 'Text', 'Ask about a scent, check on an order, plan a visit or tell us about a wedding you need gifts for. WhatsApp is the quickest way to reach us, and a person will answer you. For an order you have placed, you can also use the [tracking page](/track).'] } },
    search('Contact Cavinza | WhatsApp, Phone and Shop', 'Message Cavinza on WhatsApp, call us or visit our shop in Kunta, Vapi. Ask about scents, orders, delivery and perfume gifts for weddings.')] },

  'questions-top': { name: 'Top of the questions page', path: '/questions', about: 'The heading above all questions and answers', parts: [
    { id: 'top', name: 'Words on the page', fields: {
      h: ['line', 'Heading', 'Questions and answers'],
      p1: ['text', 'Text', 'Everything people usually ask before they buy, answered in a few plain sentences. Still wondering about something? Message us on WhatsApp and we will help.'] } },
    search('Perfume Questions Answered | Cavinza Help', 'Payment, delivery, storage, choosing a scent and more. Clear answers to the questions people ask before they buy a Cavinza perfume.')] },

  shared: { name: 'On many pages', path: '/perfumes/desert-angel', about: 'The two answers on every perfume page and the line at the bottom of the website', parts: [
    { id: 'perfume', name: 'On every perfume page', fields: {
      q1: ['line', 'First question', 'Delivery and returns'],
      a1: ['text', 'Answer', 'Order with your PIN code and we confirm the delivery charge and date with you on WhatsApp before we pack. If your bottle arrives damaged, send us a photo and we will put it right. Read more about [delivery and returns](/delivery-and-returns).'],
      q2: ['line', 'Second question', 'How to store it'],
      a2: ['text', 'Answer', 'Keep the bottle upright with its cap on, in a cupboard or a drawer. Heat, sunlight and damp bathrooms change the way a perfume smells over time.'] } },
    { id: 'foot', name: 'Bottom of every page', fields: {
      foot: ['text', 'About Cavinza', 'Cavinza is a perfume and cosmetics brand from Vapi, Gujarat, making eau de parfum for people who like to leave an impression.'] } }] },
};

// Guides, note guides and collections. An empty box may stay empty only for the kinds that end with a question mark.
const google = { id: 'search', name: 'In Google', fields: { title: ['title', 'Google title'], description: ['about', 'Google description'] } };
export const kinds = {
  journal: { name: 'Guides', one: 'guide', path: '/journal/', heading: 'title', parts: [
    { id: 'top', name: 'Top of the guide', fields: { heading: ['line', 'Heading'], topic: ['button', 'Topic, for example Gifting'], lead: ['text', 'First text'] } },
    { id: 'body', name: 'The guide', fields: { body: ['list', 'part'] } },
    { id: 'shown', name: 'Perfumes under the guide', fields: { perfumes: ['perfumes', 'Up to eight perfumes'] } }, google] },
  notes: { name: 'Notes', one: 'note', path: '/perfume-notes/', heading: 'name', parts: [
    { id: 'top', name: 'The note', fields: { heading: ['button', 'Name'], match: ['button', 'Word to look for in the notes of a perfume'], exclude: ['line?', 'Words that do not count, with a comma between them'], icon: ['ingredient', 'Ingredient picture'], tint: ['mood', 'Colour mood'] } },
    { id: 'words', name: 'Words on the page', fields: { smells: ['text', 'What it smells like'], does: ['text', 'What it does in a perfume'], choose: ['text', 'Which perfume to choose'] } }, google] },
  collections: { name: 'Collections', one: 'collection', path: '/perfumes/', fixed: true, heading: 'name', parts: [
    { id: 'top', name: 'Top of the page', fields: { heading: ['line', 'Heading'], chip: ['button', 'Name on the filter button'], intro: ['text', 'Text'] } },
    { id: 'more', name: 'Below the perfumes', fields: { more: ['line', 'Heading'], lead: ['text?', 'Text under the heading'], body1: ['text', 'First text'], body2: ['text', 'Second text'] } }, google] },
};
export const fieldsOf = (def) => Object.assign({}, ...def.parts.map((p) => p.fields));
export const original = (id) => ({ ...Object.fromEntries(Object.entries(fieldsOf(pages[id])).map(([k, f]) => [k, f[2]])), ...(pages[id].sort && { order: moving(pages[id]).map((p) => p.id), off: moving(pages[id]).filter((p) => p.off).map((p) => p.id) }) });
export const moving = (def) => def.parts.filter((p) => p.id !== 'search');
