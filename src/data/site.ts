export const site = {
  name: 'Lex Southin-Webb',
  /** Browser / search title for the home page (aim ~30–60 chars). */
  title: 'Lex Southin-Webb · Software developer',
  /**
   * Meta description for home and fallbacks (aim ~120–160 chars).
   * Lead with who/what so AI summaries and SERPs get the entity early.
   */
  description:
    'Software developer at ChaChing (True Prices) working on chat, messaging, and Open Data. Personal essays on local AI, tools, Linux, and games.',
  /** Shorter blurb for Open Graph / social cards. */
  ogDescription:
    'Developer at True Prices. Essays on local AI, tools, Linux, and games.',
  url: 'https://lexwebb.co.uk',
  email: 'hello@lexwebb.co.uk',
  locale: 'en',
  links: {
    github: 'https://github.com/lexwebb',
    linkedin: 'https://www.linkedin.com/in/lex-southin-webb-76b582103/',
    youtube: 'https://www.youtube.com/@InfiniteBoxStudios',
  },
  hero: {
    intro:
      'Software developer at ChaChing (True Prices), building the Milton chat agent, multi-modal messaging surfaces, and Open Data. Off the clock: Quartermaster, Halyrd, and game dev.',
    now: 'ChaChing (True Prices)',
    building: 'Quartermaster',
    making: 'Go Critical',
  },
} as const;
