/* The one worked example on the page. The train, the chart and the draft all
   read from here, so a post can never be turned down in one place and used in
   another.

   This is a SAMPLE. The posts look like real ones, but every person, handle,
   community and number is made up, and the page says so. Never put a real
   person's handle on a post they did not write.

   To swap in a real case: use real posts you have permission to show, set
   `isSample: false`, and check that every number is true.

   [[double brackets]] mark the words OASIX picks out when it reads a post. */

export const VERDICTS = {
  act: { label: 'Confirmed', plain: 'OASIX acts on this one' },
  supports: { label: 'Backs it up', plain: 'Used as evidence' },
  no: { label: 'Turned down', plain: 'OASIX leaves this alone' },
};

export const PLATFORMS = {
  reel: 'Instagram Reels',
  short: 'YouTube Shorts',
  reddit: 'Reddit',
  x: 'X',
};

export const CASE = {
  isSample: true,
  brand: 'A Jaipur kurta label',
  goal: 'Sell handblock cotton kurtas to women who wear them to work.',
};

/* In the order the train carries them. `stack` puts a short post under the one
   before it, in the same car. */
export const POSTS = [
  {
    id: 'lehenga',
    platform: 'reel',
    topic: 'A wedding lehenga everyone wants',
    name: 'styledbyrheaa__',
    media: 'silk',
    text: '[[The wedding lehenga]] everyone is asking me about',
    audio: 'Original audio',
    likes: '82K',
    comments: '1,204',
    shares: '6,310',
    verdict: 'no',
    reason: 'Wrong buyer. You sell daywear.',
  },
  {
    id: 'bucket',
    platform: 'reddit',
    topic: 'One wash, blue bucket',
    community: 'KurtaTalk',
    name: 'blue_bucket_again',
    time: '1 day ago',
    title: 'Washed my handblock kurta once. The whole bucket went blue.',
    text: 'Cold water, no machine, and it still took a white dupatta with it. [[Does any brand actually test this]] before selling?',
    media: 'hands',
    likes: '1.4K',
    comments: '318',
    verdict: 'supports',
    reason: 'Same question on another app.',
  },
  {
    id: 'sale',
    platform: 'x',
    dark: true,
    topic: 'A rival’s 70% off sale',
    name: 'Kurta Bazaar Direct',
    handle: 'kurtabazaar_dx',
    time: '3h',
    text: 'FLAT 70% OFF on everything. [[This weekend only.]] No code needed. Tell your sister, tell her sister.',
    media: 'bangles',
    replies: '940',
    reposts: '388',
    likes: '2.1K',
    views: '96K',
    verdict: 'no',
    reason: 'Replying starts a price war.',
  },
  {
    id: 'wash',
    platform: 'reel',
    topic: 'First wash of a handblock kurta',
    name: 'priyawearstowork',
    media: 'line',
    text: 'Bought a handblock kurta. Washed it once. Look at the colour.',
    audio: 'Original audio',
    likes: '9,482',
    comments: '212',
    shares: '1,077',
    sheet: [
      { name: 'meghnaa.k_', text: '[[Which brand actually doesn’t bleed?]] Tired of ruining whites.', likes: '486', time: '2d' },
      { name: 'officewali_ritu', text: 'Same. Need a name, not a washing tip', likes: '203', time: '1d' },
      { name: 'the.cotton.edit_', text: 'Following this for the answer', likes: '118', time: '1d' },
    ],
    verdict: 'act',
    reason: '61 people ask which brand won’t run. No brand has replied.',
  },
  {
    id: 'sherwani',
    platform: 'reddit',
    dark: true,
    topic: 'Rush order for a sherwani',
    community: 'DesiWardrobe',
    name: 'groom_in_9_days',
    time: '6 hr. ago',
    title: 'Tailor in Indore for a sherwani? I have nine days.',
    text: 'Two shops have already said no. [[Budget is flexible]], panic is not.',
    likes: '64',
    comments: '41',
    verdict: 'no',
    reason: 'You don’t make sherwanis.',
  },
  {
    id: 'separately',
    stack: true,
    platform: 'x',
    topic: '“Wash separately” means what?',
    name: 'Ananya S',
    handle: 'ananya_irons',
    time: '19h',
    text: 'Every handblock label says “wash separately”. [[Nobody shows what happens]] if you don’t. Just show me the water.',
    replies: '87',
    reposts: '412',
    likes: '3.6K',
    views: '141K',
    verdict: 'supports',
    reason: 'She describes the exact video to make.',
  },
  {
    id: 'audio',
    platform: 'short',
    topic: 'Trending beat-drop outfit change',
    name: 'stitchandswitch_',
    media: 'sew',
    text: 'Outfit change [[on the beat drop]] #trending',
    likes: '46K',
    comments: '812',
    verdict: 'no',
    reason: '46 fashion brands have done it. Nothing to add.',
  },
  {
    id: 'giveaway',
    platform: 'reel',
    topic: 'Festive saree giveaway',
    name: 'festive.deals.daily_',
    media: 'diya',
    text: 'Follow and [[tag 2 friends]] to win a festive saree',
    audio: 'Festive mix',
    likes: '31K',
    comments: '5,400',
    shares: '2,018',
    verdict: 'no',
    reason: 'Tags, not buyers.',
  },
  {
    id: 'may',
    platform: 'reddit',
    topic: 'What to wear to office in May',
    community: 'DesiWardrobe',
    name: 'melting_in_nagpur',
    time: '4 days ago',
    title: 'What do you all wear to office in May?',
    text: 'It is 44 degrees and the AC is decorative. [[Answered: loose cotton, light colours.]] Thank you all.',
    likes: '902',
    comments: '276',
    verdict: 'no',
    reason: 'Right buyer, but it’s already answered.',
  },
  {
    id: 'shoes',
    stack: true,
    platform: 'x',
    dark: true,
    topic: 'Rain ruining shoes',
    name: 'Farhan',
    handle: 'farhan_wetsocks',
    time: '8h',
    text: 'Mumbai rain has now claimed [[three pairs of shoes]] in one week. I am going to office in floaters and nobody can stop me.',
    replies: '52',
    reposts: '130',
    likes: '1.9K',
    views: '58K',
    verdict: 'no',
    reason: 'Funny, but not about clothes.',
  },
  {
    id: 'care',
    platform: 'short',
    topic: 'Washing handblock at home',
    name: 'textile.notes.amd',
    media: 'pots',
    text: 'How I wash [[handblock prints at home]]',
    likes: '3.1K',
    comments: '164',
    verdict: 'supports',
    reason: 'People want wash advice. Same worry.',
  },
  {
    id: 'market',
    platform: 'short',
    topic: 'Inside a saree market',
    name: 'galli.to.godown_',
    media: 'seller',
    text: 'Inside a [[wholesale saree market]] at 7 am',
    likes: '118K',
    comments: '2.2K',
    verdict: 'no',
    reason: 'Huge views. Wrong buyer.',
  },
];

/* Loose comments that stream past above the posts. */
export const COMMENTS = [
  ['reel', 'nandini.rao_', 'does this one bleed in the [[first wash]]'],
  ['reddit', 'u/starch_and_iron', 'Vinegar did nothing. [[Lost two white shirts.]]'],
  ['x', '@tanvi_folds', 'why is [[cotton that lasts]] so hard to find'],
  ['short', '@verma.at.work', 'price please'],
  ['reel', 'kavya_in_khadi', '[[link to the blue one??]]'],
  ['reddit', 'u/lint_roller_99', 'Pockets. [[Kurtas need pockets.]]'],
  ['x', '@sleeveless_june', 'office AC is 16 degrees, [[send sleeves]]'],
  ['reel', 'roohi.stitches', 'gorgeous 😍'],
  ['short', '@amma_ka_almirah', 'salt water, [[then dry in shade]]'],
  ['reddit', 'u/metro_to_mill', '[[Which size]] if I am between M and L?'],
  ['x', '@ironing_never', 'any kurta that [[survives a washing machine]]'],
  ['reel', 'sana.wearsblue', 'mine faded [[in a month]]'],
  ['short', '@dupatta.diaries_', 'part 2 please'],
  ['reddit', 'u/hem_and_haw_', 'Tailor wants 400 for a hem. Normal?'],
  ['reel', 'dilli.desk.job', '[[wore this to work]], three people asked'],
  ['x', '@block_by_blok', 'handblock or screen print, [[how do you tell]]'],
].map(([platform, name, text]) => ({ platform, name, text }));

export const postById = (id) => POSTS.find((post) => post.id === id);

export const DRAFT = {
  postId: 'wash',
  decision: 'Wash your own kurta on camera, next to something white.',
  why: [
    ['Right buyer', 'Women asking about cotton kurtas they wear to work.'],
    ['Still open', '61 people asked. No brand has replied.'],
    ['Yours to answer', 'You make the fabric, so you can test it on camera.'],
  ],
  condition: 'Only post it if the kurta passes. If the colour runs, OASIX drops the idea.',
  shots: [
    { id: 'hook', time: '0–2s', line: 'You asked if the colour runs.', shot: 'Indigo kurta over a white bucket' },
    { id: 'wash', time: '2–8s', line: 'Cold water. One wash.', shot: 'Kurta and white dupatta, same bucket' },
    { id: 'lift', time: '8–14s', line: 'Look at the water.', shot: 'Kurta lifted out, water in view' },
    { id: 'line', time: '14–20s', line: 'Still indigo. Still white.', shot: 'Both on the line, side by side' },
  ],
  caption: [
    'You asked which handblock kurta doesn’t bleed. So we washed ours with a white dupatta and filmed it.',
    'First wash at home: cold water, mild soap, on its own, dried in shade.',
    'Save this for laundry day.',
  ],
  reply: 'We filmed a wash test to answer this. It’s on our page.',
};

/* Which files exist for each picture name in public/feed. */
export const VIDEO = new Set(['sew', 'silk', 'diya']);
