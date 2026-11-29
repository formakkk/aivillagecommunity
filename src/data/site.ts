// Shared site details, kept in one place so every page uses the same values.

/** Every "Apply" button links to the Google Form (the application route). */
export const APPLY_URL = 'https://forms.gle/GZbvUVJsaTgcKRY97';

export const CONTACT_EMAIL = 'hello@aivillagecommunity.com';

/**
 * Where the contact form and newsletter signup send their answers: the Google Apps Script web app
 * (apps-script/Code.gs), deployed on 29 Nov 2026 from formak@formakestudio.com as "AI Village website forms".
 * If the script is ever redeployed as a *new* deployment, its address changes and must be updated here.
 */
export const FORM_ENDPOINT =
  'https://script.google.com/macros/s/AKfycbwPBztS3S1YmsNprWMr7J3T_FZMnxC1VxDj0BGyioVLQXqSywnVuwTMVhGNqcwrdlg/exec';

export const SOCIAL = {
  instagram: 'https://www.instagram.com/aivillagecommunity',
  linkedin: 'https://www.linkedin.com/company/ai-village-community/about/',
};

/** Navigation links, in the same order and wording as the live site. */
export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Past Edition', href: '/goa-edition' },
  { label: 'Upcoming Edition', href: '/bali-edition' },
  { label: 'Contact Us', href: '/contact-us' },
];

/**
 * Page titles (browser tab and Google link) and descriptions (the text under the link in Google).
 * Wording approved by Ana on 29 Nov 2026. Keep titles under 60 characters and descriptions under 155.
 * The Bali title includes the dates: update it when the next edition is announced.
 */
export const PAGE_META = {
  home: {
    title: 'AI Village - A Growing Community of Women in AI',
    description:
      'A community and residency for women founders, leaders and investors navigating AI. Next stop: Bali Edition, 25–28 February 2027.',
  },
  goa: {
    title: 'Goa Edition | AI Village',
    description:
      "Look back at AI Village's first edition in Goa: a sold-out gathering of women founders, leaders, technologists and investors navigating AI together.",
  },
  bali: {
    title: 'Bali Edition, 25–28 Feb 2027 | AI Village',
    description:
      'A 4-day residency in Bali for women founders, CXOs and investors leading in the AI era. Gain strategic clarity and a trusted circle to build with.',
  },
  contact: {
    title: 'Contact Us | AI Village',
    description:
      "Questions about AI Village or the Bali Edition? Send us a message or write to hello@aivillagecommunity.com and we'll get back to you.",
  },
  privacy: {
    title: 'Privacy Policy | AI Village',
    description:
      'How AI Village, operated by Formak Estudio Private Limited, collects, uses and protects your information, and how to ask us to update or delete it.',
  },
};

export const DEFAULT_TITLE = PAGE_META.home.title;
export const DEFAULT_DESCRIPTION = PAGE_META.home.description;

/** Google Analytics (GA4) for AI Village. Not a secret: it appears in every page. Only loads after cookie consent. */
export const GA_MEASUREMENT_ID = 'G-DF2SXHJBK0';
