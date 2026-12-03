import { defineCatalogItem, type Preview } from 'handoff-app/react';
import Hero from './Hero';

const item = defineCatalogItem({
  id: 'hero',
  name: 'Hero',
  description: 'The opening band of a page: optional badge, a large heading, one supporting line and up to two actions.',
  group: 'Page sections',
  type: 'block',
  tags: ['intro', 'headline', 'landing'],
  shouldDo: ['One heading of at most eight words.', 'Put the main action in primaryLabel.'],
  shouldNotDo: ['Do not stack two heroes on one page.', 'Do not write a subheading longer than two lines.'],
  implementation: Hero,
});

export default item;

type HeroPreview = Preview<typeof item>;

export const Default = {
  args: {},
} satisfies HeroPreview;

export const NoBadge = {
  name: 'No badge',
  args: {
    badge: '',
    heading: 'Plan less, ship more',
    secondaryLabel: '',
  },
} satisfies HeroPreview;
