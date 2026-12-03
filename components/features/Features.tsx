import React, { useEffect, useRef, useState } from 'react';

export interface FeatureItem {
  title: string;
  description: string;
  /** Hugeicons name without the prefix, e.g. "rocket-01". See https://hugeicons.com/icons */
  icon?: string;
  /** Short stat shown above the description, e.g. "3x". */
  stat?: string;
  /** Trend line under the stat. The first word is highlighted, e.g. "+12% this quarter". */
  trend?: string;
}

export interface FeaturesProps {
  /** Small pill label above the heading. */
  eyebrow?: string;
  /** Section heading. */
  heading?: string;
  /** Short intro under the heading. */
  intro?: string;
  /** Feature cards. */
  items?: FeatureItem[];
  /** Number of columns in the grid. */
  columns?: 2 | 3 | 4;
  /** Fade the cards in one by one when the block scrolls into view. */
  animate?: boolean;
}

/** True once the element has entered the viewport (stays true afterwards). */
function useInView<T extends Element>(enabled: boolean) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(!enabled);

  useEffect(() => {
    if (!enabled || !ref.current || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [enabled]);

  return { ref, inView };
}

const Features: React.FC<FeaturesProps> = ({
  eyebrow = 'Why teams switch',
  heading = 'Fewer tools, clearer answers',
  intro = 'Everything your team needs to plan, review and launch lives in one calm workspace with sensible defaults.',
  columns = 3,
  items = [
    { icon: 'rocket-01', stat: '3x', trend: '+18% faster releases', title: 'Release velocity', description: 'Automated checks run on every change so reviews take minutes, not days.' },
    { icon: 'checkmark-circle-02', stat: '1,204', trend: '+9% this month', title: 'Checks passed', description: 'Every rule is versioned and auditable, with a plain-language reason attached.' },
    { icon: 'server-stack-01', stat: '99.9%', trend: '+0.4% uptime', title: 'Available', description: 'Built on boring, reliable infrastructure so your team never waits on us.' },
  ],
  animate = true,
}) => {
  const { ref, inView } = useInView<HTMLDivElement>(animate);
  const gridClass = [
    'features__grid',
    `features__grid--${columns}`,
    animate ? 'features__grid--animated' : '',
    inView ? 'is-visible' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
  <section className="features">
    <div className="features__inner">
      {eyebrow && <span className="badge badge--pill features__eyebrow">{eyebrow}</span>}
      <h2 className="display features__heading">{heading}</h2>
      {intro && <p className="features__intro">{intro}</p>}
      <div ref={ref} className={gridClass}>
        {/* Index keys, not content keys: these labels are inline-editable, and a key
            made of the row's own text cannot be marked (wrapping the value collapses
            every row onto one key) and remounts the row mid-edit as the text changes.
            Safe here: a static prop, never sorted, filtered or reordered. */}
        {items.map((item, index) => {
          const [trendValue, ...trendRest] = (item.trend ?? '').split(' ');
          return (
            <div key={index} className="features__card" style={{ '--i': index } as React.CSSProperties}>
              <div className="features__card-head">
                <span className="features__icon" aria-hidden="true">
                  <i className={`hgi hgi-stroke hgi-${item.icon ?? 'star'}`} />
                </span>
                <h3 className="features__card-title">{item.title}</h3>
              </div>
              {item.stat && <p className="display features__stat">{item.stat}</p>}
              {item.trend && (
                <p className="features__trend">
                  <span className="features__trend-value">{trendValue}</span> {trendRest.join(' ')}
                </p>
              )}
              <p className="features__body">{item.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
  );
};

export default Features;
