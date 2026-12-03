import React from 'react';

export interface ClosingCtaProps {
  /** Main heading. */
  heading?: string;
  /** Supporting line under the heading. */
  subheading?: string;
  /** Button label. */
  ctaLabel?: string;
  /** Button href. */
  ctaHref?: string;
}

const ClosingCta: React.FC<ClosingCtaProps> = ({
  heading = 'Ready when your team is',
  subheading = 'Set up a workspace in minutes and invite everyone who ships with you.',
  ctaLabel = 'Get started',
  ctaHref = '#',
}) => (
  <section className="closing-cta">
    <div className="closing-cta__panel">
      <h2 className="display closing-cta__heading">{heading}</h2>
      {subheading && <p className="closing-cta__subheading">{subheading}</p>}
      <a href={ctaHref} className="btn btn--inverse closing-cta__button">
        {ctaLabel}
      </a>
    </div>
  </section>
);

export default ClosingCta;
