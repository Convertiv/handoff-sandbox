import { defineCatalogItem, type Preview } from 'handoff-app/react';
import Features from './Features';

const item = defineCatalogItem({
  id: 'features',
  name: 'Features',
  description: 'A grid of feature cards with an eyebrow, heading and intro. Cards can show an icon, a stat and a trend line.',
  group: 'Page sections',
  type: 'block',
  tags: ['features', 'cards', 'benefits'],
  shouldDo: ['Use three or six cards in three columns.', 'Keep card descriptions to one sentence.'],
  shouldNotDo: ['Do not mix cards with and without stats in one grid.', 'Do not use more than eight cards.'],
  implementation: Features,
});

export default item;

type FeaturesPreview = Preview<typeof item>;

export const Default = {
  args: {},
} satisfies FeaturesPreview;

export const TwoColumns = {
  name: 'Two columns',
  args: {
    columns: 2,
    animate: false,
    items: [
      {
        title: 'Reviews in one place',
        description: 'Every comment and approval sits next to the work.',
        stat: '2x',
        trend: '+40% faster sign-off',
      },
      {
        title: 'Launch checklists',
        description: 'Nothing ships until every item is checked.',
        stat: '0',
        trend: 'missed steps last quarter',
      },
    ],
  },
} satisfies FeaturesPreview;
