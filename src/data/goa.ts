// Text and photos for the Goa Edition page (/goa-edition), copied from the live Framer site.
// Edit wording here; the layout lives in src/components/goa/.

const img = (file: string) => `/images/goa/${file}.webp`;

export const hero = {
  image: { src: img('hero'), alt: '' },
  lines: ['We threw a stone in the pond…', 'and ripples are reaching the ocean.'],
  intro: [
    'A room full of people navigating the same transition.',
    'Who came together: founders, leaders, operators, technologists, investors, designers.',
  ],
  // On phones the first stat is a single line: "Our very first edition was sold out !"
  stats: [
    { title: ['Our very', 'first edition'], caption: 'Was Sold Out!', phone: ['Our very first edition was sold out !'] },
    { title: ['8', 'speakers'], caption: 'One Community', phone: ['8', 'speakers'] },
    { title: ['4', 'Days'], caption: 'One Immersive experience In Goa', phone: ['4', 'Days'] },
  ],
};

export const lookBack = {
  eyebrow: 'A look back at the journey',
  title: 'We came together with more questions than answers',
  groups: [
    {
      image: { src: img('lookback-01'), alt: 'Number 01, group photo of all participants in a masked image design', width: 418, height: 240 },
      who: "CXO's",
      question:
        'How much of my hesitation to own AI decisions is judgment, and how much is never quite believing I belonged in the room?',
      text: 'Nearly two-thirds of enterprises cite security and accountability, not capability, as the real blocker to scaling agentic AI. This is the technical-governance question CXOs are actually sitting with, not "should we use AI," but "have I built the guardrails for when it acts autonomously and gets it wrong."',
    },
    {
      image: { src: img('lookback-02'), alt: 'Number 02, group discussion in a masked image design', width: 448, height: 240 },
      who: 'Founders',
      question: 'Where does a multi-agent team actually replace me, and what judgment must I build that no agent ever will?',
      text: "Multi-agent teams can execute ideas faster than ever, which is exactly why so many founders now feel their ideas are disposable, replaceable the moment someone else prompts a similar build. This question forces her to locate the one thing speed can't replace, her own judgment, before she optimizes for velocity over conviction",
    },
    {
      image: { src: img('lookback-03'), alt: 'Number 03, salsa session in a masked image design', width: 312, height: 240 },
      who: 'Subject matter experts',
      question:
        "If an agent could do 80% of what I do, what's the 20% that actually requires me, and have I ever let myself say that out loud, or has imposter syndrome kept me proving my worth instead of naming it?",
      text: 'The tension between staying a specialist and being taken seriously as a leader, without becoming a generalist to be believed',
    },
  ],
};

export const sessions = {
  eyebrow: 'Sessions',
  title: 'Speaker Takeaways',
  items: [
    {
      name: 'Shreya Krishnan',
      text: "In her session, Shreya Krishnan brought UNESCO's own Outlook Study on AI and Gender in South Asia into the room, data showing women co-author most AI research but hold only 26% of research-leadership roles, and used it to name the gap between imposter syndrome and reality",
      image: { src: img('session-shreya-krishnan'), alt: 'A still of Shreya Krishnan speaking during her session', position: 'left center' },
    },
    {
      name: 'Juhi Bhatnagar & Dr. Sheeba Khan',
      // The folded column on desktop lists the names the other way round, as on the live site.
      shortName: 'Dr. Sheeba Khan & Juhi Bhatnagar',
      text: 'VCs are increasingly screening past the demo, weighing technical depth, domain expertise, and capital discipline over how impressive the AI itself looks',
      image: { src: img('session-juhi-bhatnagar-sheeba-khan'), alt: 'A still of Juhi Bhatnagar & Dr. Sheeba Khan speaking during their session' },
    },
    {
      name: 'Kirthiga Reddy',
      text: 'A room of women stepping back from execution to ask what it means to lead through AI',
      image: { src: img('session-kirthiga-reddy'), alt: 'A still of Kirthiga Reddy speaking during her session' },
    },
    {
      name: 'Sandhya Kapoor',
      text: "Knowing exactly which systems deserve AI-native rebuilding, and which ones don't, before cost decides for you",
      image: { src: img('session-sandhya-kapoor'), alt: 'A still of Sandhya Kapoor speaking during her session' },
    },
    {
      name: 'Revathi Raghunath',
      text: 'Sharpen their problem statements, using the RISE framework to surface where AI genuinely fit',
      image: { src: img('session-revathi-raghunath'), alt: 'A still of Revathi Raghunath speaking during her session' },
    },
    {
      name: 'Ankit Vengurlekar',
      text: "In an age where AI can build almost anything, his session asked one sharper question, who are you, and why does it matter that it's you building it",
      image: { src: img('session-ankit-vengurlekar'), alt: 'A still of Ankit Vengurlekar speaking during his session', position: 'left center' },
    },
  ],
};

export const beyondGoa = {
  image: { src: img('beyond-goa'), alt: 'Resort balcony overlooking the venue at night' },
  eyebrow: 'Beyond Goa',
  title: 'What Did They Take Away?',
  text: 'Fifteen women, from different worlds and walks of life, left Goa carrying a little more of each other with them. New ideas, new courage, and a sense that whatever comes next, they don’t have to build it alone.',
  // Listed in reading order of the live 2 × 2 grid (left column first).
  takeaways: ['Clearer paths', 'Fresh perspective', 'Braver ideas', 'Lasting connections'],
};

export const moments = {
  eyebrow: 'Little moments',
  title: 'The Moments We’ll Carry With Us',
  dragHint: 'Drag to forward ahead',
  photos: [
    { src: img('moment-01'), wide: true, alt: 'Group photo of all participants with a speaker after a session' },
    { src: img('moment-02'), wide: false, alt: 'Dinner setting with a beautifully arranged table' },
    { src: img('moment-03'), wide: true, alt: 'Four women seated during a session, with one speaking into a microphone' },
    { src: img('moment-04'), wide: false, alt: 'Three women seated during a session, with one speaking into a microphone' },
    { src: img('moment-05'), wide: true, alt: 'Participants meditating in a gazebo at night' },
    { src: img('moment-06'), wide: false, alt: 'Stairway at the resort where the event was held' },
    { src: img('moment-07'), wide: true, alt: 'Group photo of all participants after a salsa session' },
    { src: img('moment-08'), wide: false, alt: 'Two participants dancing during a salsa session' },
  ],
};
