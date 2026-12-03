import React from 'react';

export interface HeaderLink {
  label: string;
  href?: string;
  /** Show a small dropdown caret after the label. */
  hasMenu?: boolean;
}

export interface HeaderProps {
  /** Brand name shown on the left. */
  brand?: string;
  /** Navigation links shown in the middle. */
  links?: HeaderLink[];
  /** Plain text link on the right, e.g. "Sign in". */
  textLinkLabel?: string;
  /** Secondary pill button label. */
  secondaryLabel?: string;
  /** Primary pill button label. */
  primaryLabel?: string;
}

const Header: React.FC<HeaderProps> = ({
  brand = 'Acme',
  links = [
    { label: 'Platform', hasMenu: true },
    { label: 'Workflows' },
    { label: 'Library', hasMenu: true },
    { label: 'Plans' },
    { label: 'Stories' },
  ],
  textLinkLabel = 'Sign in',
  secondaryLabel = 'Talk to us',
  primaryLabel = 'Start for free',
}) => (
  <header className="header">
    <a href="#" className="brand">
      <span className="brand__mark" aria-hidden="true" />
      {brand}
    </a>
    <nav className="header__nav">
      {/* Index keys, not content keys: these labels are inline-editable, and a key
          made of the row's own text cannot be marked (wrapping the value collapses
          every row onto one key) and remounts the row mid-edit as the text changes.
          Safe here: a static prop, never sorted, filtered or reordered. */}
      {links.map((link, index) => (
        <a key={index} href={link.href ?? '#'} className="header__link">
          {link.label}
          {link.hasMenu && <span className="header__caret" aria-hidden="true" />}
        </a>
      ))}
    </nav>
    <div className="header__actions">
      {textLinkLabel && (
        <a href="#" className="header__text-link">
          {textLinkLabel}
        </a>
      )}
      {secondaryLabel && (
        <a href="#" className="btn btn--secondary btn--sm">
          {secondaryLabel}
        </a>
      )}
      <a href="#" className="btn btn--primary btn--sm">
        {primaryLabel}
      </a>
    </div>
  </header>
);

export default Header;
