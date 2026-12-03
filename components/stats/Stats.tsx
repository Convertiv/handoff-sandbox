import React from 'react';

export interface StatItem {
  value: string;
  label: string;
}

export interface StatsProps {
  /** Brand name shown top left. */
  brand?: string;
  /** Small uppercase line under the brand. */
  tagline?: string;
  /** Opening part of the statement, in white. */
  heading?: string;
  /** Closing part of the statement, highlighted in blue. */
  headingHighlight?: string;
  /** Paragraph under the statement. */
  body?: string;
  /** The numbers. */
  items?: StatItem[];
}

const Stats: React.FC<StatsProps> = ({
  brand = 'Acme',
  tagline = 'Trusted by teams who ship on a schedule',
  heading = 'From two-person startups to global platforms,',
  headingHighlight = 'we work alongside teams to turn rough plans into releases they can stand behind.',
  body = 'Every workspace gets the same care: clear ownership, honest timelines, and checks that run on every change. Size does not change the standard.',
  items = [
    { value: '98%', label: 'Teams renew each year' },
    { value: '40k+', label: 'Releases shipped' },
    { value: '120+', label: 'Integrations supported' },
  ],
}) => (
  <section className="stats">
    <div className="stats__inner">
      <div className="stats__aside">
        <p className="brand stats__brand">
          <span className="brand__mark" aria-hidden="true" />
          {brand}
        </p>
        {tagline && <p className="mono stats__tagline">{tagline}</p>}
      </div>
      <div className="stats__main">
        <h2 className="stats__heading">
          {heading} {headingHighlight && <span className="stats__highlight">{headingHighlight}</span>}
        </h2>
        {body && <p className="stats__body">{body}</p>}
        <dl className="stats__list">
          {/* Index keys, not content keys: these labels are inline-editable, and a key
              made of the row's own text cannot be marked (wrapping the value collapses
              every row onto one key) and remounts the row mid-edit as the text changes.
              Safe here: a static prop, never sorted, filtered or reordered. */}
          {items.map((item, index) => (
            <div key={index} className="stats__item">
              <dt className="display stats__value">{item.value}</dt>
              <dd className="stats__label">{item.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default Stats;
