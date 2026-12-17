// Text and photos for the Bali Edition page (/bali-edition), copied from the live Framer site.
// Edit wording, dates or the fee here; the layout lives in src/components/bali/.

const img = (file: string) => `/images/bali/${file}.webp`;

export const hero = {
  // Background video (from Ana, 17 Dec 2026), web-sized copies without sound. The video carries its own words
  // ("AI VILLAGE / Bali Edition", the dates), so the hero shows only the button over it (Ana's choice).
  // Phones and tablets get a vertical version: the whole video in the middle, over a blurred copy of itself,
  // so no words are cut off at any screen shape. The poster shows while it loads and for visitors who ask for reduced motion.
  video: '/images/bali/hero-video.mp4',
  videoPhone: '/images/bali/hero-video-phone.mp4',
  poster: '/images/bali/hero-poster.webp',
  name: 'AI Village',
  edition: 'Bali Edition',
  dates: '24-28 February 2027',
  button: 'Join The Bali Cohort',
};

export const overview = {
  eyebrow: 'Overview',
  title: 'What is Bali Edition?',
  image: { src: img('overview-temple'), alt: 'Carved Balinese temple gates with tall bamboo penjor poles at sunset' },
  items: [
    {
      title: 'Who is it for?',
      text: 'For women making decisions without a playbook. Founders, leaders, operators, investors, and domain experts questioning what AI changes for their business, teams, industries, and work.',
    },
    {
      title: 'Why should you come?',
      text: 'Go beyond AI tools. Learn how leaders are reshaping products, teams, and growth with AI while solving your own challenges alongside peers who truly understand the journey.',
    },
    {
      title: 'What will you gain?',
      text: 'A clearer direction for what comes next. Leave with new perspectives, practical AI insights, progress on the challenge brought into the room, and a group of people to continue learning and building with.',
    },
    {
      title: 'Why a 4-day residency?',
      text: "You can't rethink how you lead between calls. Four uninterrupted days give you the space to think deeply, build intentionally, and form relationships that last beyond the residency.",
    },
  ],
};

export const beyond = {
  eyebrow: 'What stays',
  title: 'Beyond The 4 Days',
  items: [
    {
      title: 'A Global Village',
      text: "The relationships don't end with the residency. Stay connected to a community of women across countries, through an active WhatsApp network where you'll keep sharing opportunities, job openings, perspectives, and support long after the Village.",
    },
    {
      title: 'A Trusted Circle',
      text: 'Architecture, Agents & Tech Stack Labs: Evaluate agentic orchestration, no/low-code integrations, and technical moats before base models commoditize your product, with AI professionals you can turn to as your projects grow.',
    },
    {
      title: 'An AI-Ready Playbook',
      text: 'A practical blueprint with clear priorities and decision frameworks to build AI-ready teams, turn ideas into action, and lead with confidence. Yours to keep and put to work from day one.',
    },
    {
      title: 'Your Next Steps',
      text: 'Leave knowing what to work on next. Turn the conversations and ideas from the residency into clear priorities and actions to take forward, with follow-up catch-up and review sessions and free advisory from Formak Estudio.',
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
      title: ['Grounding Throughout the Day'],
      text: 'Small moments to pause, move, and reset throughout the day. Make space to breathe, reflect, and return to the conversations with clarity.',
    },
    {
      title: ['Walking', 'Conversations'],
      text: 'A chance to continue the conversation while getting some fresh air. Walk, talk, and make space for ideas to unfold at a different pace.',
    },
    {
      title: ['Reflection', 'Time'],
      text: 'Time to step back from a conversation and think. Write things down, follow a thought, or simply give yourself space to process what’s coming up.',
    },
    {
      title: ['Small Circle', 'Dialogues'],
      text: 'Dedicated pauses throughout the residency to process insights, capture ideas and translate learning into personal action.',
    },
    {
      title: ['Sunset', 'Conversations'],
      text: 'No agenda, no presentation, nowhere else to be. Some of the best ideas, collaborations, and friendships begin in these unplanned conversations.',
    },
  ],
};

export const residency = {
  eyebrow: 'What to expect',
  title: 'Inside the Residency',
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
  includes: [
    '4 Days / 3 Nights at a serene luxury estate in Bali',
    'Full gourmet dining with dietary-tailored meals',
    'Personalized AI Reflection Journal & pre-residency assessment',
    'Post-residency 1-on-1 roadmap follow-up',
    'Lifetime access to a global community of women leaders',
  ],
  feeLabel: 'Residential fee',
  fee: '$ 2,222',
  feeNote: 'Tax excluded',
};

export const journey = {
  eyebrow: 'The Journey',
  title: ['Four days. Four themes.', 'One journey toward AI leadership.'],
  days: [
    { label: 'Day 01', title: 'Pause & Connect', text: 'Arrive, slow down, and meet people you’ll spend the next four days with.', color: 'bg-terracota-shade-200', icon: 'day-01' },
    { label: 'Day 02', title: 'See Clearly', text: 'See what AI changes. Challenge assumptions, explore possibilities, and find your opportunity.', color: 'bg-olive-shade-200', icon: 'day-02' },
    { label: 'Day 03', title: 'Build Something', text: 'Bring your challenge. Explore ideas, test approaches, and discover what AI means for you.', color: 'bg-off-white-shade-600', icon: 'day-03' },
    { label: 'Day 04', title: 'Lead Forward', text: 'Decide what comes next. Leave with priorities, direction, and people for the journey ahead.', color: 'bg-marroon', icon: 'day-04' },
  ],
};

export const join = {
  eyebrow: 'Ready to apply ?',
  title: 'Apply Now to Join the AI Village Community',
  button: 'Join The Bali Cohort',
};
