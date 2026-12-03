import { defineCatalogItem, type Preview } from 'handoff-app/react';
import ClosingCta from './ClosingCta';

const item = defineCatalogItem({
  id: 'closing-cta',
  name: 'Closing CTA',
  description: 'The last call to action on a page: heading, one line and one button.',
  group: 'Page sections',
  type: 'block',
  tags: ['call to action', 'signup', 'conversion'],
  shouldDo: ['Use once, just before the footer.', 'Repeat the main action from the hero.'],
  shouldNotDo: ['Do not add a second button.', 'Do not use a heading longer than six words.'],
  implementation: ClosingCta,
});

export default item;

type ClosingCtaPreview = Preview<typeof item>;

export const Default = {
  args: {},
} satisfies ClosingCtaPreview;

export const Custom = {
  name: 'Custom copy',
  args: {
    heading: 'Try it with your team',
    subheading: 'Free for the first 30 days.',
    ctaLabel: 'Start a trial',
  },
} satisfies ClosingCtaPreview;
