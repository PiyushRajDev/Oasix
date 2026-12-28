/* The sample case. Every person, handle, number and brand here is made up.
   [[words]] are the part OASIX picks out when it reads a post. */

export const CASE = {
  isSample: true,
  brand: 'A spicy ramen startup (sample)',
  goal: 'Get tried by people who eat at 2am',
};

/* verdict: pick (make this), backs (more people saying it), skip. */
export const POSTS = [
  { id: 'ramen', platform: 'reel', verdict: 'pick', media: 'ramen', name: 'noods.after.dark', text: '2am ramen check. what are we putting in it', audio: 'original audio', likes: '212K', comments: '6,340', shares: '18K',
    reason: '9,204 people liked the dare. No brand has done it.',
    sheet: [
      { name: 'maahi.eats', time: '2d', likes: '9,204', text: '[[strawberry ice cream. in spicy ramen.]] trust me' },
      { name: 'kabir_irl_', time: '2d', likes: '3,118', text: 'calling the police' },
      { name: 'its.tara.again', time: '1d', likes: '1,870', text: 'no brand is brave enough' },
    ] },
  { id: 'dance', platform: 'reel', verdict: 'skip', media: 'dance', name: 'riyamoves.mp4', text: 'learned this in 4 tries (lie)', audio: 'sped up version', likes: '1.1M', comments: '8,021', shares: '64K', reason: 'Cute dance. Nothing to do with ramen.' },
  { id: 'crime', platform: 'threads', verdict: 'backs', name: 'sanya.unfiltered', time: '14h', text: 'ice cream in spicy ramen is not a crime. [[it’s sweet, cold and it kills the burn.]] grow up', likes: '4,410', replies: '903', reposts: '288', shares: '150', reason: 'Same dare, new app. People are defending it.' },
  { id: 'screentime', platform: 'x', verdict: 'skip', dark: true, name: 'Dev', handle: 'dev_is_offline', time: '3h', text: 'my screen time report just asked [[if i’m okay]]', replies: '211', reposts: '4.8K', likes: '61K', views: '1.9M', reason: 'Relatable. Not about food.' },
  { id: 'cat', platform: 'reel', verdict: 'skip', media: 'cat', name: 'biscuit.the.menace', text: 'he pays [[zero rent]]', audio: 'original audio', likes: '640K', comments: '5,512', shares: '91K', reason: 'A cat in a hat. We wish.' },
  { id: 'ranked', platform: 'reddit', verdict: 'backs', dark: true, community: 'HostelKitchen', name: 'spoon_thief_4', time: '9 hr. ago', title: 'Ranked every 2am ramen add-on so you don’t have to', text: 'Cheese: safe. Egg: classic. [[Ice cream: I saw god.]]', likes: '3.2K', comments: '417', reason: 'It won the ranking. Free taste test.' },
  { id: 'kick', platform: 'short', verdict: 'skip', media: 'kick', name: 'jaykicks', text: 'my knees filed a complaint', likes: '402K', comments: '3.1K', reason: 'Huge views. Wrong crowd.' },
  { id: 'mine', platform: 'reddit', verdict: 'skip', community: 'FlatmateStories', name: 'window_guy_', time: '6 hr. ago', title: 'Flatmate has started labelling the air', text: 'There is a sticky note on the window. [[It says MINE.]]', likes: '18K', comments: '1.2K', reason: 'Funny. No way in for a ramen brand.' },
  { id: 'dog', platform: 'reel', verdict: 'skip', media: 'dog', name: 'milo.has.opinions', text: 'told him he’s adopted', audio: 'sad violin', likes: '890K', comments: '7,400', shares: '120K', reason: '10/10 dog. Zero noodles.' },
  { id: 'sale', platform: 'x', verdict: 'skip', name: 'Noodle Planet', handle: 'noodleplanet_x', time: '1h', text: 'BUY 4 GET 4. ENDS TONIGHT. [[THIS IS NOT A DRILL]]', replies: '44', reposts: '102', likes: '380', views: '52K', reason: 'A rival’s sale. Replying starts a price war.' },
  { id: 'neon', platform: 'reel', verdict: 'skip', media: 'neon', name: 'lost.in.neon', text: 'this street does something to me', audio: 'slowed + reverb', likes: '77K', comments: '604', shares: '9K', reason: 'Pretty. Nobody’s asking anything.' },
  { id: 'hostel', platform: 'x', verdict: 'backs', name: 'Zoya', handle: 'zoya_is_awake', time: '5h', text: 'a girl in my hostel put ice cream in her ramen and [[now the whole floor does it]]', replies: '640', reposts: '3.3K', likes: '29K', views: '880K', reason: 'It’s spreading in real life. Go now.' },
  { id: 'visor', platform: 'short', verdict: 'skip', media: 'visor', name: 'nightshift.fm', text: 'me opening my laptop at 9:01', likes: '256K', comments: '1.9K', reason: 'That trend peaked last week.' },
  { id: 'situation', platform: 'threads', verdict: 'skip', name: 'mitali.txt', time: '2h', text: 'situationship update: he liked my story and [[left me on read]]', likes: '12.8K', replies: '2,140', reposts: '610', shares: '490', reason: 'Messy. Stay out of it.' },
  { id: 'walk', platform: 'short', verdict: 'skip', media: 'walk', name: 'aru.walks', text: 'walking like there’s a camera crew', likes: '98K', comments: '870', reason: 'Main character energy. Not your story.' },
  { id: 'rain', platform: 'reddit', verdict: 'skip', dark: true, community: 'CricketRainDelay', name: 'umbrella_uncle', time: '20 min. ago', title: 'Rain delay thread, part 47', text: 'Still raining. [[Same jokes.]] Sort by new.', likes: '940', comments: '6.6K', reason: 'Loud thread. Wrong room.' },
  { id: 'latte', platform: 'reel', verdict: 'skip', media: 'latte', name: 'pour.decisions_', text: 'turn the sound ON', audio: 'original audio', likes: '45K', comments: '312', shares: '4K', reason: 'Right mood. Wrong liquid.' },
  { id: 'water', platform: 'threads', verdict: 'skip', name: 'aarav.tries', time: '40m', text: 'day 4 of learning to cook. today [[i burnt water]]', likes: '9', replies: '2', reposts: '0', shares: '0', reason: 'Close, but nine likes. Not yet.' },
];

/* The small stuff that flies past between posts. */
export const NOISE = ['link??', 'who asked', 'part 2 pls', 'no because why is this me', 'bro WHAT', 'drop the recipe', 'ratio', 'real', 'unfollowing', 'day 3 of asking'];

export const postById = (id) => POSTS.find((post) => post.id === id);
export const PICK = POSTS.find((post) => post.verdict === 'pick');
export const BACKS = POSTS.filter((post) => post.verdict === 'backs');
export const SKIPS = POSTS.filter((post) => post.verdict === 'skip');

export const DRAFT = {
  decision: 'Put ice cream in it. On camera.',
  why: [
    ['Right people', 'They’re already up at 2am, eating ramen.'],
    ['Wide open', '9,204 likes on the dare. No brand has done it.'],
    ['Easy to film', 'One bowl, one scoop, one phone.'],
  ],
  condition: 'Only post it if you’d eat it again. If it’s bad, say so on camera.',
  shots: [
    { id: 'cut-hook', time: '0–2s', line: 'you said ice cream. in ramen.', shot: 'Dead stare at the bowl' },
    { id: 'cut-scoop', time: '2–5s', line: 'fine.', shot: 'Strawberry scoop, way too close' },
    { id: 'cut-dare', time: '5–8s', line: 'it’s 2:14am. nobody stop us.', shot: 'Noodles up, blow once' },
    { id: 'cut-slurp', time: '8–12s', line: 'wait. why is it good.', shot: 'First bite, no cutaway' },
  ],
  caption: ['you asked. we regret nothing.', 'spicy ramen + one scoop of strawberry. that’s the recipe.', 'tag the friend who’d eat this.'],
  reply: 'we did it. it’s on our page. please don’t call the police.',
};
