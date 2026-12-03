import { defineCatalogItem, type Preview } from 'handoff-app/react';
import Header from './Header';

const item = defineCatalogItem({
  id: 'header',
  name: 'Header',
  description: 'Top navigation bar: brand mark, up to five links, a text link and two calls to action.',
  group: 'Navigation',
  type: 'block',
  tags: ['navigation', 'menu', 'top bar'],
  shouldDo: ['Use once, as the first block on the page.', 'Keep link labels to one or two words.'],
  shouldNotDo: ['Do not add more than five links.', 'Do not use two primary actions.'],
  implementation: Header,
});

export default item;

type HeaderPreview = Preview<typeof item>;

export const Default = {
  args: {},
} satisfies HeaderPreview;

export const Minimal = {
  name: 'Minimal',
  args: {
    links: [
      {
        label: 'Product',
      },
      {
        label: 'Pricing',
      },
    ],
    textLinkLabel: '',
    secondaryLabel: '',
  },
} satisfies HeaderPreview;
