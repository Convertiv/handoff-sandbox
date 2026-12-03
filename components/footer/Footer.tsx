import React from 'react';

export interface FooterColumn {
  title: string;
  links: string[];
}

export interface FooterProps {
  /** Brand name shown on the left. */
  brand?: string;
  /** Short tagline under the brand. */
  tagline?: string;
  /** Link columns on the right. */
  columns?: FooterColumn[];
  /** Copyright line at the bottom. */
  copyright?: string;
  /** Small legal links on the bottom right. */
  legalLinks?: string[];
}

const Footer: React.FC<FooterProps> = ({
  brand = 'Acme',
  tagline = 'A calm workspace for teams that plan, review and launch together.',
  columns = [
    { title: 'Platform', links: ['Overview', 'Workflows', 'Integrations', 'Changelog'] },
    { title: 'Company', links: ['About', 'Stories', 'Careers', 'Press'] },
    { title: 'Help', links: ['Guides', 'Contact', 'Status', 'Security'] },
  ],
  copyright = `© ${new Date().getFullYear()} Acme Labs`,
  legalLinks = ['Privacy', 'Terms'],
}) => (
  <footer className="footer">
    <div className="footer__inner">
      <div className="footer__top">
        <div>
          <p className="brand footer__brand">
            <span className="brand__mark" aria-hidden="true" />
            {brand}
          </p>
          <p className="footer__tagline">{tagline}</p>
        </div>
        <div className="footer__columns">
          {/* Index keys, not content keys: these labels are inline-editable, and a key
              made of the row's own text cannot be marked (wrapping the value collapses
              every row onto one key) and remounts the row mid-edit as the text changes.
              Safe here: a static prop, never sorted, filtered or reordered. */}
          {columns.map((col, index) => (
            <div key={index}>
              <p className="footer__col-title">{col.title}</p>
              <ul className="footer__list">
                {/* Index keys — see the note above. */}
                {col.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a href="#" className="footer__link">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="footer__bottom">
        <span>{copyright}</span>
        <div className="footer__legal">
          {/* Index keys — see the note above. */}
          {legalLinks.map((link, index) => (
            <a key={index} href="#" className="footer__legal-link">
              {link}
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
