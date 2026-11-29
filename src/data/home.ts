// Text and image details for the Home page, copied from the live site (aivillagecommunity.com, 27 Nov 2026).
// Images live in public/images/home/. Until a file is added there, the page shows a neutral placeholder.

export const hero = {
  // Hero statement, styled like the LinkedIn banner: Sentient, with key words in Carattere.
  // Each line is a list of [text, isAccent] pieces.
  lines: [
    [
      ['What you arrive with is a ', false],
      ['question', true],
      ['.', false],
    ],
    [
      ['What you leave with is ', false],
      ['clarity', true],
      [' ', false],
      ['& a', true],
      [' ', false],
      ['village', true],
      [' to build with.', false],
    ],
  ] as [string, boolean][][],
  nextStop: 'Next Stop: Bali Edition 25-28 Feb 2027',
  button: 'Join Bali Edition',
  videoDesktop: '/images/home/hero-desktop.mp4',
  videoPhone: '/images/home/hero-phone.mp4',
  poster: '/images/home/hero-poster.webp',
};

export const partners = {
  projectBy: { label: 'A project by', logo: '/images/home/partners/formak-estudio.svg', name: 'Formak Estudio' },
  poweredBy: {
    label: 'Powered by',
    // Logos in the order they scroll on the live site. Names are used as image descriptions.
    logos: [
      { file: 'partner-01.svg', width: 174, height: 64 },
      { file: 'partner-02.png', width: 92, height: 64 },
      { file: 'partner-03.jpeg', width: 72, height: 72 },
      { file: 'partner-04.png', width: 129, height: 64 },
      { file: 'partner-05.png', width: 72, height: 72 },
      { file: 'partner-06.png', width: 146, height: 48 },
      { file: 'partner-07.png', width: 130, height: 64 },
      { file: 'partner-08.png', width: 190, height: 72 },
      { file: 'partner-09.png', width: 75, height: 72 },
      { file: 'partner-10.png', width: 269, height: 64 },
      { file: 'partner-11.svg', width: 125, height: 64 },
    ],
  },
};

export const why = {
  eyebrow: 'The Why',
  title: 'AI Village for What Comes Next',
  paragraphs: [
    'AI Village began with two simple beliefs: the future of AI is too important to navigate alone, and the world we leave behind should be better for those who come after us.',
    'For four days, 15 women from different worlds come together: founders, CXOs, investors, consultants and industry leaders, each carrying their own questions about AI, leadership and what comes next.',
    'Created by women, for women, AI Village is more than a residency. It is a space to step away from the noise, find clarity in the uncertainty, and leave with a roadmap, a little more courage, and people to build alongside.',
  ],
  image: { src: '/images/home/why-pool.webp', alt: 'Woman relaxing in a serene resort pool surrounded by tropical plants' },
};

export const villages = {
  eyebrow: 'Upcoming Editions',
  title: 'Our Next Villages',
  items: [
    {
      place: 'Bali, Indonesia',
      date: '25-28 Feb 2027',
      status: 'Applications Open',
      open: true,
      href: '/bali-edition#hero',
      image: { src: '/images/home/village-bali.webp', alt: 'Iconic Bali temple surrounded by lush tropical greenery' },
    },
    {
      place: 'London, United Kingdom',
      date: 'Q3 2027',
      status: 'Coming Soon..',
      open: false,
      image: { src: '/images/home/village-london.webp', alt: 'Big Ben and the London skyline' },
    },
    {
      place: 'Madrid, Spain',
      date: 'Q4 2027',
      status: 'Coming Soon..',
      open: false,
      image: { src: '/images/home/village-madrid.webp', alt: 'Colorful Spanish landscape with vibrant buildings and palm trees' },
    },
  ],
};

export const whyNow = {
  eyebrow: 'Why now?',
  title: 'Why this moment matters',
  items: [
    {
      title: '01 | The Shift',
      text: 'AI is already reshaping industries, organisations and the way we work. The real challenge isn’t learning another tool. It’s learning to think differently.',
    },
    {
      title: '02 | The Moment',
      text: 'The women shaping what comes next won’t be the ones who know every tool. They’ll be the ones who think clearly, trust themselves, and act.',
    },
    {
      title: '03 | The Missing Room',
      text: 'Yet so many women are navigating this shift alone. There is endless pressure to have the answers, but very little space to ask the questions.',
    },
  ],
};

export const quote1 = {
  text: 'AI Village is a place to pause, question, learn, build and find the women you want beside you as you shape what comes next.',
  author: 'Ana García, AI Village Founder',
};

export const speakers = {
  eyebrow: 'Voices',
  title: 'Meet the Mentors',
  dragHint: 'Drag to forward ahead',
  people: [
    { name: 'Kirthiga Reddy', role: 'CEO & Co-Founder, OptimizeGEO | Founder, AI Kiran | Ex-Head, Meta India & South Asia | Ex-SoftBank Partner', photo: 'kirthiga-reddy' },
    { name: 'Shreya Krishnan', role: 'MD AnitaB.org Ind & Asia, UNESCO W4EAISA Responsible AI Advocate', photo: 'shreya-krishnan' },
    { name: 'Juhi Bhatnagar', role: 'Founding member- Indian AI Research Organization (IAIRO) | Investor-Forj capital | EX-Snap Inc.', photo: 'juhi-bhatnagar' },
    { name: 'Sandhya Kapoor', role: 'SVP, Central Platform | Flipkart| Ex-Paypal & Meta | Global Product & Technology Executive | California', photo: 'sandhya-kapoor' },
    { name: 'Dr. Sheeba Khan', role: 'CEO- Atal Incubation centre | EX-Assistant Vice President L-Incubator IIM Lucknow', photo: 'sheeba-khan' },
    { name: 'Ankit Vengurlekar', role: 'Founder, Antar Wellness | Author, The Ankit Letter | Former TV Anchor & Tech Journalist | Executive Communication Coach', photo: 'ankit-vengurlekar' },
    { name: 'Mamta Saikia', role: 'Founder, Mosaika Impact | Ex-CEO, Bharti Airtel Foundation | Influential Leaders 2019 (AACSB, USA)', photo: 'mamta-saikia' },
    { name: 'Angelica Fernandez', role: 'Co-Founder, Formak Estudio | Ex EY Studio+ | 10+ years across product, UX & brand design', photo: 'angelica-fernandez' },
    { name: 'Puneesh Kumar', role: 'CEO – Consumer Intelligence, Reliance Intelligence | Ex-GM, Google Search India | Ex-Director & CEO, Alexa India, Amazon | AI-Driven Innovator', photo: 'puneesh-kumar' },
    { name: 'Kritika Satsangi', role: 'Founder AI Village | Co-Founder, Formak Estudio | Ex-EY London', photo: 'kritika-satsangi' },
    { name: 'Aabhinandan Chatterjee', role: 'Co-Founder & CEO , GCCX | Building AI-Native Teams & GCCs from India | Built Revolut India (0 -> 900) | Ex-McKinsey', photo: 'aabhinandan-chatterjee' },
    { name: 'Ana Garcia Villanueva', role: 'Co-Founder, Formak Estudio | Director, AI Village | Accelerating product growth with strategic UX & AI', photo: 'ana-garcia-villanueva' },
    { name: 'Abhishek Kathpal', role: 'Co-Founder, GCCX | Running India Team Builds End-to-End | Co-Founder, Longlist.io | 10 Yrs in Recruitment Tech', photo: 'abhishek-kathpal' },
    { name: 'Radhika Iyengar', role: 'Country Director, Women in Tech India | Director – Analytics & Personalization, TA Digital | IIBA Board Member', photo: 'radhika-iyengar' },
    { name: 'Ankur C', role: 'Site Lead at Notion | Building AI Search & Agents | Ex-Google & Snap', photo: 'ankur-c' },
    { name: 'Bhagyasrie M Masorkar', role: 'Founder, Rovura™ | Strategic Growth & Tech Sales Leader | AI Kiran ’Task Force’ 25', photo: 'bhagyasrie-m-masorkar' },
  ],
};

export const takeaway = {
  eyebrow: 'Take away',
  title: 'What We Want Our Participants to Take Home',
  items: [
    {
      title: 'Clarity',
      text: 'Make decisions with more conviction, even when the path isn’t certain, with AI professionals you can turn to along the way.',
    },
    {
      title: 'AI Stack',
      text: 'See where AI can create real value, and what isn’t worth pursuing. Plus the AI tools and access to use on your own.',
    },
    {
      title: 'A Roadmap',
      // "Formak Estudio" is shown in bold, as on the live site.
      text: 'Turn your ideas into a practical plan you can actually act on, with follow-up and free advisory from **Formak Estudio**, plus discounts on ongoing projects.',
    },
    {
      title: 'Your Village',
      text: 'Leave with women who will challenge, encourage and champion you long after the Village, and a ready-made WhatsApp community for news, job openings, and contact with mentors and women from other villages.',
    },
  ],
};

export const quote2 = {
  lines: ['She doesn’t have to build the future alone.', 'She only has to find the women willing to build it with her.'],
  author: 'Kritika Satsangi, AI Village Founder',
  image: { src: '/images/home/quote-swing.webp', alt: 'Bali beach with a swing overlooking the sea at sunset' },
};

export const beyond = {
  eyebrow: 'Beyond the village',
  title: 'Some things stay with you',
  background: '/images/home/beyond-card.webp',
  items: [
    { number: '1', title: 'Keep Building', text: 'We keep you accountable! Your cohort stays close, checks in, and helps turn your roadmap into action.' },
    { number: '2', title: 'Stay Connected', text: 'The Village stays with you! A circle to call on, learn from, celebrate with and lean on as you keep growing.' },
    { number: '3', title: 'Give Back', text: 'What we build, we share! As the Village grows, we open doors, share what we’ve learned, and make the path easier for those who come next.' },
  ],
};

export const joinBali = {
  eyebrow: 'Next stop: Bali',
  title: 'Join Us For Our Next Cohort In Bali',
  button: 'Apply Now',
  image: { src: '/images/home/join-bali.webp', alt: 'Rustic Bali resort surrounded by tropical plants' },
  steps: [
    {
      number: '01',
      title: 'Rolling Review',
      text: 'Applications are reviewed personally, on a rolling basis. Apply early, we close once the cohort is complete.',
    },
    {
      number: '02',
      title: 'Invitation Confirmed',
      text: 'Seats are confirmed by invitation after a brief review process. You will hear from us within 5 business days.',
    },
    {
      number: '03',
      title: 'Get In Touch',
      text: 'Questions? Write to hello@aivillagecommunity.com. We read and respond to every message.',
    },
  ],
};
