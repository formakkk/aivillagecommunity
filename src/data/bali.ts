// Text and photos for the Bali Edition page (/bali-edition). Copy updated by Ana on 17 Dec 2026 (two tracks:
// Village Fellowship and Executive Programme).
// Edit wording, dates or the fee here; the layout lives in src/components/bali/.

const img = (file: string) => `/images/bali/${file}.webp`;

export const hero = {
  // Background video (from Ana, 17 Dec 2026), web-sized copies without sound. A version without words is on its
  // way from Ana; until then the current video (which has its own words) plays behind the title.
  // Phones and tablets get a vertical version: the whole video in the middle, over a blurred copy of itself.
  // The poster shows while it loads and for visitors who ask for reduced motion.
  video: '/images/bali/hero-video.mp4',
  videoPhone: '/images/bali/hero-video-phone.mp4',
  poster: '/images/bali/hero-poster.webp',
  title: 'THE NEXT MOVE',
  dates: '24-28 FEBRUARY 2027',
  buttons: ['Apply for the Fellowship', 'Join the Executive Programme'],
};

export const overview = {
  eyebrow: 'Overview',
  title: 'THE NEXT MOVE',
  intro: [
    'You built a career on knowing what comes next. AI just changed what next looks like.',
    'Five days. Twenty women. Bali.',
    'Leave with your next move.',
  ],
  dates: '24-28 February 2027',
  image: { src: img('overview-temple'), alt: 'Carved Balinese temple gates with tall bamboo penjor poles at sunset' },
  whoTitle: 'Who is it for?',
  fellowship: {
    name: 'Village Fellowship',
    intro: 'Two problems the industry needs solved. Senior women lead them. The work is published under your names.',
    expertise: 'Expertise we select for: Technology · Product · Research · Industry · Growth',
    text: 'Lend your judgment in the Fellowship to the problem that matters. Your name goes on the result.',
    status: '1 Problem statement open',
  },
  executive: {
    name: 'Executive Programme',
    intro: 'For leaders who would rather shape AI decisions than inherit them.',
    pods: [
      {
        name: 'Built to Bought Pod',
        audience: [
          'Founders with a live AI product and first users or revenue, ready to find buyers and price with confidence',
          'Intrapreneurs at Director level or above, carrying an AI product or new business line that needs adoption inside or customers outside',
        ],
        status: '2 spots left',
      },
      {
        name: "The Maker's Studio",
        audience: [
          'For senior leaders in finance, HR, operations, legal, healthcare, marketing, sales, education or consulting. No code. One real problem from your work. One tool you built yourself.',
        ],
        status: '2 spots left',
      },
    ],
  },
  gainTitle: 'What will you gain?',
  gainIntro: 'Your judgment took twenty years to build. AI decisions are being made now. Be in them.',
  gains: [
    { title: 'Judgment, not just tools', text: 'when to use AI, when not to, and who is accountable' },
    { title: 'Your edge, mapped', text: 'what to keep, learn, relearn and let go' },
    { title: 'Learn by building', text: 'bring a real problem and build your own AI agent to solve it, guided step by step. No code needed.' },
    { title: 'Find your village', text: 'the start of friendships that stay with you long after Bali' },
    { title: 'Fully hosted', text: 'stay, meals, yoga, sound healing and a cultural evening. All you do is show up.' },
  ],
};

export const quote = {
  lines: ['Come for five days.', 'Stay for the women who will still pick up the phone five years from now.'],
};

// Each card: a short title, then (where there is one) what it means.
export const beyond = {
  eyebrow: 'What stays',
  title: 'Beyond The 5 Days',
  groups: [
    {
      name: 'Executive Programme',
      items: [
        { title: 'AI Reality Map', text: 'what is really changing in your work and industry' },
        { title: 'AI Leverage Map', text: 'where AI gives you the edge, and your personal AI stack' },
        { title: "Your pod's work", text: 'a tested go-to-market plan, or a tool you built yourself' },
        { title: 'Your 6-week Next Move', text: 'a plan you start the week you get home' },
        { title: 'Access to the Fellows', text: 'five days working beside some of the sharpest minds in AI and industry' },
        { title: 'A trusted circle that stays long after Bali' },
      ],
    },
    {
      name: 'Village Fellowship',
      items: [
        { title: 'Shape the hard calls', text: 'how data is used, who it serves, and how the solution stays responsible and green' },
        { title: 'Your thinking, published', text: 'a co-authored paper and prototype under your name' },
        { title: 'A lasting contribution', text: 'your work becomes part of the AI Village knowledge hub, used by every edition after' },
        { title: 'A trusted circle that stays long after Bali' },
      ],
    },
  ],
};

// Titles are split into lines where the live site breaks them.
export const experience = {
  eyebrow: 'The experience',
  title: 'Village Experience',
  image: { src: img('experience-pool'), alt: 'Swimming pool with a floating sofa surrounded by lush greenery.' },
  items: [
    {
      title: ['Curated Dinner', 'Conversations'],
      text: 'Long dinners, good food and conversations beyond introductions. A space for ideas, questions, and connections to emerge naturally.',
    },
    {
      title: ['Grounding Sessions'],
      text: 'Small moments to pause, move, and reset throughout the day. Healing sessions to tune within, to find clarity for outside.',
    },
    {
      title: ['Walking', 'Conversations'],
      text: 'A chance to continue the conversation during the cultural walks in Bali.',
    },
    {
      title: ['Reflection', 'Time'],
      text: 'Time to step back from a conversation and think. Structured time & space for yourself to process what’s coming up.',
    },
    {
      title: ['Small Circle', 'Dialogues'],
      text: 'Dedicated pauses throughout the residency to process insights, capture ideas and translate learning into personal action.',
    },
  ],
};

export const residency = {
  eyebrow: 'What to expect',
  title: 'Inside the Residency (from Goa)',
  items: [
    {
      label: 'Working Labs',
      // Same sentence as Founder Hot Seats on the live site; kept as is until the team sends the right one.
      text: 'A confidential problem-solving session. Founders work alongside investors and VCs.',
      image: { src: img('residency-working-labs'), alt: 'Group of participants raising their hands during a discussion' },
    },
    {
      label: 'Executive Dialogues',
      text: 'Confidential conversations on leading AI change, and high-stakes decisions.',
      image: { src: img('residency-executive-dialogues'), alt: 'Investor speaking into a microphone' },
    },
    {
      label: 'AI Strategy Workshops',
      text: 'Identify high-impact AI opportunities, prioritise investments and build an AI roadmap.',
      image: { src: img('residency-ai-strategy-workshops'), alt: 'Two people standing and chatting together' },
    },
    {
      label: 'AI Stack Studios',
      text: 'Explore, test and build with the most effective AI tools and workflows.',
      image: { src: img('residency-ai-stack-studios'), alt: 'Two people sitting together and discussing an idea' },
    },
    {
      label: 'Fireside Conversations',
      text: 'Thought-provoking dialogues. Explore future of leadership, innovation and responsible AI.',
      image: { src: img('residency-fireside-conversations'), alt: 'Three people chatting during a bonfire conversation' },
    },
    {
      label: 'Founder Hot Seats',
      text: 'A confidential problem-solving session. Founders work alongside investors and VCs.',
      image: { src: img('residency-founder-hot-seats'), alt: 'Participant presenting her idea into a microphone' },
    },
  ],
};

export const pricing = {
  image: { src: img('pricing-portrait'), alt: 'Portrait of a confident woman' },
  eyebrow: 'Essentials',
  title: 'Invest In Yourself',
  intro: 'Every seat includes stay, all meals, airport transfers, yoga, sound healing and a cultural evening.',
  executive: {
    name: 'Executive Programme',
    includes: [
      'An intake call to set your goal before you arrive',
      "Your own pod: From Built to Bought or The Maker's Studio",
      'Your AI Reality Map, AI Leverage Map and 6-week Next Move',
      'Mentor time on your own work, with learning and building tools',
      'Five days working beside the Fellows',
      'Six weeks of follow-up after Bali',
      'Gifts to take home',
    ],
    fees: [
      { label: 'Early bird till 10th January', fee: '$ 2,500', note: 'Tax as applicable' },
      { label: 'Standard from 11th January', fee: '$ 3,500', note: 'Tax as applicable' },
    ],
    button: 'Book your Executive seat',
  },
  fellowship: {
    name: 'Village Fellowship',
    text: 'Fellows give five days of expertise to a shared problem and commit to delivering the published work. In return, the Fellowship is subsidised.',
    fee: 'Fee shared on selection.',
    button: 'Apply for the Fellowship',
  },
  goodToKnowTitle: 'Good to know',
  goodToKnow: [
    'Flights to Bali are not included',
    'Seats are transferable. Refunds until 15 January 2027.',
    'Sending leaders from your company? Write to us for company packages.',
    '50% on booking, balance by 31 January 2027. Early bird ends on 10 January or when seats fill.',
  ],
};

export const journey = {
  eyebrow: 'The Journey',
  title: ['Three working groups', 'One journey toward AI leadership.'],
  days: [
    { label: 'Day 01', title: 'The Opening Circle', text: 'Meet the village. Meet your pod. Get to work on the problem in front of you.', color: 'bg-terracota-shade-200', icon: 'day-01' },
    { label: 'Day 02', title: 'The Honest Mirror', text: 'Name your edge: what to keep, learn, relearn and let go. Pods build.', color: 'bg-olive-shade-200', icon: 'day-02' },
    { label: 'Day 03', title: 'The Still Point', text: 'A day to go deeper inward. Healing sessions, breathwork and time in nature, with the work on yourself at the centre.', color: 'bg-off-white-shade-600', icon: 'day-03' },
    { label: 'Day 04', title: 'Deep Work', text: 'Back in your pod, clearer. Build, test with real people, sharpen.', color: 'bg-marroon', icon: 'day-04' },
    { label: 'Day 05', title: 'Show Your Work', text: 'Pods present to the village. Your next move. The closing circle.', color: 'bg-yellow-shade-400', icon: 'day-05' },
  ],
};

export const join = {
  eyebrow: 'Ready to apply ?',
  title: 'Apply Now to Join the AI Village Community',
  button: 'Join The Bali Cohort',
};
