export type WorkArea = {
  title: string;
  description: string;
  highlight?: boolean;
};

export const work: WorkArea[] = [
  {
    title: 'Chatbots',
    description:
      'True Prices’ Milton agent: turn workers, streaming conversations, white-label clients, and the native chat embed that carries a session across web and mobile.',
    highlight: true,
  },
  {
    title: 'Multi-modal messaging',
    description:
      'Chat that isn’t just text: result cards, refine panes, maps, schema forms, and rideshare itineraries rendered in the same thread as the reply.',
  },
  {
    title: 'Open Data & procurement',
    description:
      'Public True Prices pages, MCP connectors, and a self-serve procurement console: credits, teams, and billing for API customers.',
  },
];
