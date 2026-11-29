// Text of the Privacy Policy page (/privacy-policy), copied word for word from the live Framer site.
// Updated 29 Nov 2026 (approved by Ana): Google Analytics with a cookie banner.
// Each section is a heading followed by blocks: a paragraph (string) or a bulleted list (string[]).

export const privacy = {
  eyebrow: 'Overview',
  title: 'AI Village Community – Privacy Policy',
  chips: ['2026', '© 2026 Formak Estudio Private Limited. All rights reserved.'],
  sections: [
    {
      heading: 'Who we are',
      blocks: [
        "AI Village Community is a space for women working in and with AI. We host in-person gatherings and an online community, and we share what we do at aivillagecommunity.com. This site is operated by Formak Estudio Private Limited, which currently runs AI Village. This policy explains, in plain language, what information we collect, why we collect it, and the choices you have. We aim to collect only what we need, keep it safe, and never sell it. If anything here is unclear, just get in touch and we'll happily explain.",
      ],
    },
    {
      heading: 'What we collect',
      blocks: [
        "We only collect what you type into a form on our website. Usually that's just:",
        ['Your name', 'Your email address', 'Anything else a form asks for (for example, a short message or question)'],
        "We don't collect anything you haven't chosen to share. If you accept analytics cookies, we also see how people use the site (see \"Cookies and analytics\" below).",
      ],
    },
    {
      heading: 'How we use your information',
      blocks: [
        'We use what we collect to:',
        [
          'Organise and run our events and community.',
          "Reply to you and send updates you've asked for.",
          "Understand what's working and improve future gatherings.",
          "Share news about AI Village, if you've opted in.",
        ],
        'We never use your information to spam you, and you can opt out of our emails at any time.',
      ],
    },
    {
      heading: 'Photos and video from our events',
      blocks: [
        'We sometimes take photos and record video at our gatherings, including short testimonials, to share the experience and tell the AI Village story on our website and social channels.',
        "We'll always ask for your consent before recording you, and you can decline or change your mind. If you'd like a photo or clip of you removed later, just ask and we'll take it down.",
      ],
    },
    {
      heading: 'Cookies and analytics',
      blocks: [
        'We use Google Analytics to see how many people visit our website, which pages they look at and how they found us. This helps us make the site better.',
        "Google Analytics only runs if you click \"Accept\" on our cookie banner. It then sets cookies in your browser and sends Google information such as the pages you visit, your approximate location, and the type of device and browser you use. We don't use it to identify you, and we don't use it for advertising.",
        'If you click "Decline", no analytics cookies are set. You can change your choice at any time with the "Cookie settings" link at the bottom of every page, or by clearing cookies in your browser.',
      ],
    },
    {
      heading: 'Sharing your information',
      blocks: [
        'We do not sell your information, ever.',
        'We only share it with trusted service providers who help us operate, for example, our email, hosting, analytics, web font and event tools, and only so they can do that job. We may also share information if the law requires it.',
        'Some of these providers may be based outside your country, but we take care to work with ones that handle data responsibly.',
      ],
    },
    {
      heading: 'Keeping and deleting your information',
      blocks: [
        'We keep your information only for as long as we need it, to run the community, stay in touch, and meet any legal duties. After that, we delete it.',
        "We store it securely and limit who can access it. If you'd like us to delete your details sooner, just let us know.",
      ],
    },
    {
      heading: 'Your rights',
      blocks: [
        "You're in control of your information. At any time, you can ask us to:",
        ['See what information we hold about you.', "Correct anything that's wrong.", 'Delete your information.', 'Stop sending you emails or updates.'],
        "Just email us and we'll sort it out. If you're in India, you also have the right to raise a concern with the Data Protection Board of India. If you're in the EU or UK, you can complain to your local data protection authority.",
      ],
    },
    {
      heading: 'Changes to this policy',
      blocks: [
        "We may update this policy from time to time as AI Village grows. When we do, we'll post the new version here and update the date at the top. Big changes we'll let you know about directly.",
      ],
    },
  ],
  contact: {
    heading: 'Contact us',
    intro: "Questions about your privacy, or want us to update or delete your details? We'd love to hear from you.",
    // Shown with the label in bold, as on the live site. The address is copied exactly, including its spelling.
    lines: [
      { label: 'AI Village Community,', text: 'operated by Formak Estudio Private Limited' },
      { label: 'Email:', text: 'hello@aivillagecommunity.com', href: 'mailto:hello@aivillagecommunity.com' },
      { label: 'Address:', text: '5B-1 Prasanna Apartment, Bhama Shah Marg, New Delhi 110009' },
    ],
  },
};
