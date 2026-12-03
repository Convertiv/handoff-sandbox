import React from 'react';

export interface HeroProps {
  /** Text inside the small badge above the heading. */
  badge?: string;
  /** Show five stars in front of the badge text. */
  badgeStars?: boolean;
  /** Main heading. Use a newline to force a line break. */
  heading?: string;
  /** Supporting copy under the heading. */
  subheading?: string;
  /** Primary call-to-action label. */
  primaryLabel?: string;
  /** Secondary call-to-action label. */
  secondaryLabel?: string;
}

const Hero: React.FC<HeroProps> = ({
  badge = 'Loved by 150+ product teams',
  badgeStars = true,
  heading = 'Ship Every Release\nWithout the Guesswork',
  subheading = 'Plan, review and launch from a single workspace built for teams who move fast and stay careful.',
  primaryLabel = 'Start for free',
  secondaryLabel = 'Talk to us',
}) => (
  <section className="hero dot-grid">
    <div className="hero__inner">
      {badge && (
        <span className="badge hero__badge">
          {badgeStars && (
            <span className="badge__stars" aria-hidden="true">
              ★★★★★
            </span>
          )}
          {badge}
        </span>
      )}
      <h1 className="display hero__heading">{heading}</h1>
      <p className="hero__subheading">{subheading}</p>
      <div className="hero__actions">
        {secondaryLabel && (
          <a href="#" className="btn btn--secondary btn--lg">
            {secondaryLabel}
          </a>
        )}
        <a href="#" className="btn btn--primary btn--lg">
          {primaryLabel}
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
