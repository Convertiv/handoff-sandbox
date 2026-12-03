import { defineCatalogItem, type Preview } from 'handoff-app/react';
import Footer from './Footer';

const item = defineCatalogItem({
  id: 'footer',
  name: 'Footer',
  description: 'Site footer: brand, tagline, up to four link columns, copyright and legal links.',
  group: 'Navigation',
  type: 'block',
  tags: ['footer', 'links', 'legal'],
  shouldDo: ['Use once, as the last block on the page.', 'Group links into columns of four to six.'],
  shouldNotDo: ['Do not put calls to action in the footer.', 'Do not use more than four columns.'],
  implementation: Footer,
});

export default item;

type FooterPreview = Preview<typeof item>;

export const Default = {
  args: {},
} satisfies FooterPreview;

export const TwoColumns = {
  name: 'Two columns',
  args: {
    columns: [
      {
        title: 'Product',
        links: ['Features', 'Pricing', 'Changelog'],
      },
      {
        title: 'Company',
        links: ['About', 'Careers', 'Contact'],
      },
    ],
  },
} satisfies FooterPreview;
