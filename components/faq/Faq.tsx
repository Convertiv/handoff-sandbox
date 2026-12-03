import React from 'react';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqProps {
  /** Small pill label above the heading. */
  eyebrow?: string;
  /** Section heading. */
  heading?: string;
  /** Description under the heading. */
  description?: string;
  /** Questions shown in the accordion. */
  items?: FaqItem[];
  /** Index of the item that starts open. Pass -1 to start with all closed. */
  defaultOpen?: number;
}

const Faq: React.FC<FaqProps> = ({
  eyebrow = 'Good to know',
  heading = 'Questions, answered',
  description = 'The things teams usually ask before they switch. If yours is not here, we are one message away.',
  items = [
    {
      question: 'How long does it take to get set up?',
      answer:
        'Most teams are running within an afternoon. Import your existing work, invite the people who ship with you, and keep going from where you left off.',
    },
    {
      question: 'Can we keep the tools we already use?',
      answer:
        'Yes. Everything connects through the integrations you already rely on, so nothing needs to be ripped out on day one.',
    },
    {
      question: 'What happens to our data if we leave?',
      answer:
        'It stays yours. Export everything at any time in open formats, and we remove it from our systems on request.',
    },
    {
      question: 'Is there a plan for small teams?',
      answer:
        'There is a free tier for up to five people with no time limit, and paid plans grow with you from there.',
    },
    {
      question: 'Do you offer onboarding help?',
      answer:
        'Every paid plan includes a guided session with someone from our team, plus written guides for the rest.',
    },
  ],
  defaultOpen = 0,
}) => (
  <section className="faq">
    <div className="faq__inner">
      <div className="faq__intro">
        {eyebrow && <span className="badge badge--pill faq__eyebrow">{eyebrow}</span>}
        <h2 className="display faq__heading">{heading}</h2>
        {description && <p className="faq__description">{description}</p>}
      </div>
      <div className="faq__list">
        {/* Index keys, not content keys: these labels are inline-editable, and a key
            made of the row's own text cannot be marked (wrapping the value collapses
            every row onto one key) and remounts the row mid-edit as the text changes.
            Safe here: a static prop, never sorted, filtered or reordered. */}
        {items.map((item, index) => (
          <details key={index} className="faq__item" open={index === defaultOpen}>
            <summary className="faq__question">
              <span>{item.question}</span>
              <span className="faq__icon" aria-hidden="true" />
            </summary>
            <p className="faq__answer">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
