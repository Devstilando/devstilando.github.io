import { useRef, useState } from 'react';
import { Button, Logo, useOnClickOutside } from '@/components/dv';

const LanguageSwitch = ({ language, onLanguageChange }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useOnClickOutside(ref, () => setOpen(false));

  const pick = (lang) => {
    onLanguageChange(lang);
    setOpen(false);
  };

  return (
    <div className="dvl-lang" ref={ref}>
      <Button
        variant="secondary"
        size="sm"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Language"
        onClick={() => setOpen(!open)}
      >
        {language.toUpperCase()}
      </Button>
      {open && (
        <div className="dvl-lang__menu">
          <button type="button" className="dvl-lang__option" aria-current={language === 'es'} onClick={() => pick('es')}>Español</button>
          <button type="button" className="dvl-lang__option" aria-current={language === 'en'} onClick={() => pick('en')}>English</button>
        </div>
      )}
    </div>
  );
};

export const Header = ({ t, language, onLanguageChange, theme, onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const themeLabel = theme === 'dark' ? t.ui.light : t.ui.dark;
  const [themeSymbol, ...rest] = themeLabel.split(' ');
  const themeText = rest.join(' ');

  return (
    <header className="dvl-header">
      <div className="dv-container dvl-header__bar">
        <a href="#inicio" className="dvl-home" aria-label={t.ui.home}>
          <Logo size={20} />
        </a>
        <nav aria-label="Principal">
          <ul className="dvl-links">
            {t.nav.map((item) => (
              <li key={item.href}><a className="dvl-link" href={item.href}>{item.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="dvl-actions">
          <LanguageSwitch language={language} onLanguageChange={onLanguageChange} />
          <Button variant="secondary" size="sm" onClick={onToggleTheme} aria-label={themeLabel}>
            <span aria-hidden="true">{themeSymbol}</span>
            <span className="dvl-theme__text">{themeText}</span>
          </Button>
          <span className="dvl-cta">
            <Button variant="primary" size="sm" href="#contacto">{t.ui.talk}</Button>
          </span>
          <button
            className="dvl-menu"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            aria-label={menuOpen ? t.ui.close : t.ui.menu}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : t.ui.menu}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav id="menu-movil" className="dvl-mobile" aria-label="Menú">
          <ul className="dv-container dvl-mobile__list">
            {t.nav.map((item) => (
              <li key={item.href} className="dvl-mobile__item">
                <a className="dvl-mobile__link" href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
              </li>
            ))}
            <li className="dvl-mobile__cta">
              <Button variant="primary" href="#contacto" onClick={() => setMenuOpen(false)}>{t.ui.talk}</Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};
