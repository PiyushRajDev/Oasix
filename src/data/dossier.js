/* The one worked example on the page. The scan and the case file both read
   from here, so a post can never be turned down in one and used in the other.

   This is a SAMPLE: the posts, people and numbers are made up, and the page says so.
   To swap in a real case, replace the text, set `isSample: false`, and give each
   post its Instagram `url`. A "View on Instagram" link then appears by itself. */

export const VERDICTS = {
  act: 'Act on this',
  supports: 'Backs it up',
  no: 'Turned down',
};

export const CASE = {
  isSample: true,
  brand: 'A Jaipur kurta label',
  goal: 'Sell the new handblock cotton kurtas to women who wear them to work.',

  posts: [
    {
      id: 'lehenga',
      from: 'Celebrity stylist',
      format: 'Carousel',
      text: 'The wedding lehenga everyone is asking about',
      stat: '82,000 likes',
      verdict: 'no',
      reason: 'Wrong buyer. You sell daywear.',
      url: null,
    },
    {
      id: 'care',
      from: 'Textile student, Ahmedabad',
      format: 'Carousel',
      text: 'How I wash handblock prints at home',
      stat: '3,100 saves',
      verdict: 'supports',
      reason: 'People save wash advice. Same worry.',
      url: null,
    },
    {
      id: 'audio',
      from: 'Trending audio',
      format: 'Reel',
      text: 'Outfit change on the beat drop',
      stat: '46 fashion brands used it',
      verdict: 'no',
      reason: 'You would be the 47th. Nothing to add.',
      url: null,
    },
    {
      id: 'wash',
      from: 'Office-wear creator, Pune',
      format: 'Reel',
      text: 'Bought a handblock kurta. Washed it once. Look at the colour.',
      stat: '212 comments in 2 days',
      verdict: 'act',
      reason: '61 people ask which brand won’t run. No brand has replied.',
      url: null,
    },
    {
      id: 'sale',
      from: 'Rival label',
      format: 'Reel',
      text: 'Flat 70% off, this weekend only',
      stat: '940 comments',
      verdict: 'no',
      reason: 'Replying starts a price war.',
      url: null,
    },
    {
      id: 'giveaway',
      from: 'Deals page',
      format: 'Post',
      text: 'Follow and tag 2 friends to win a saree',
      stat: '5,400 comments',
      verdict: 'no',
      reason: 'Tags, not buyers.',
      url: null,
    },
  ],

  topComment: 'Which brand actually doesn’t bleed? Tired of ruining whites.',

  why: [
    ['Right buyer', 'Women asking about cotton kurtas they wear to work.'],
    ['Still open', '61 people asked. No brand has replied.'],
    ['Yours to answer', 'You make the fabric, so you can test it on camera.'],
  ],

  decision: 'Wash your own kurta on camera, next to something white.',
  condition: 'Only post it if the kurta passes. If the colour runs, OASIX drops the idea.',

  frames: [
    { id: 'hook', time: '0–2s', line: 'You asked if the colour runs.', shot: 'Indigo kurta over a white bucket' },
    { id: 'wash', time: '2–8s', line: 'Cold water. No cuts.', shot: 'Kurta and white dupatta, one wash' },
    { id: 'lift', time: '8–14s', line: 'Look at the water.', shot: 'Kurta lifted out, water in view' },
    { id: 'line', time: '14–20s', line: 'Still indigo. Still white.', shot: 'Both on the line, side by side' },
  ],
  caption: [
    'You asked which handblock kurta doesn’t bleed. So we washed ours with a white dupatta and kept the camera on.',
    'First wash at home: cold water, mild soap, on its own, dried in shade.',
    'Save this for laundry day.',
  ],
  reply: 'We filmed a wash test to answer this. It’s on our page, no cuts.',

  passed: {
    postId: 'audio',
    title: 'The trending audio',
    pro: 'Everyone is using it this week, and you could film it in an hour.',
    con: '46 fashion brands had already used it. Yours would look like theirs, and it says nothing about your kurtas.',
    call: 'Don’t post.',
  },
};

export const postById = (id) => CASE.posts.find((post) => post.id === id);
