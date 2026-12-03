import { defineCatalogItem, type Preview } from 'handoff-app/react';
import Stats from './Stats';

const item = defineCatalogItem({
  id: 'stats',
  name: 'Stats',
  description: 'A proof band: brand, heading with a highlighted phrase, body copy and up to four numbers.',
  group: 'Page sections',
  type: 'block',
  tags: ['numbers', 'proof', 'metrics'],
  shouldDo: ['Use three or four stats.', 'Keep each value short, like "98%" or "2.4M".'],
  shouldNotDo: ['Do not use stats you cannot source.', 'Do not repeat the hero heading here.'],
  implementation: Stats,
});

export default item;

type StatsPreview = Preview<typeof item>;

export const Default = {
  args: {},
} satisfies StatsPreview;

export const ThreeStats = {
  name: 'Three stats',
  args: {
    items: [
      {
        value: '120+',
        label: 'Teams',
      },
      {
        value: '4.8',
        label: 'Average rating',
      },
      {
        value: '24h',
        label: 'Support reply',
      },
    ],
  },
} satisfies StatsPreview;
