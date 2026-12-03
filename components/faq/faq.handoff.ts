import { defineCatalogItem, type Preview } from 'handoff-app/react';
import Faq from './Faq';

const item = defineCatalogItem({
  id: 'faq',
  name: 'FAQ',
  description: 'Questions and answers in an accordion, with an eyebrow, heading and description.',
  group: 'Page sections',
  type: 'block',
  tags: ['questions', 'accordion', 'help'],
  shouldDo: ['Use four to eight questions.', 'Answer in two sentences or fewer.'],
  shouldNotDo: ['Do not hide pricing or legal terms only in the FAQ.', 'Do not open more than one item by default.'],
  implementation: Faq,
});

export default item;

type FaqPreview = Preview<typeof item>;

export const Default = {
  args: {},
} satisfies FaqPreview;

export const FirstOpen = {
  name: 'First item open',
  args: {
    defaultOpen: 0,
  },
} satisfies FaqPreview;
