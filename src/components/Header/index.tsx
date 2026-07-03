import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { Button } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
import { DropdownIcon } from '../../icons/dropdown';
import { navigationItems } from '../../data/propertyLandingData';
import './styles.scss';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const handleToggleMenu = () => {
    setIsMenuOpen((current) => !current);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  const handlePointerOutside = useEffectEvent((event: PointerEvent) => {
    if (!isMenuOpen) {
      return;
    }

    const target = event.target;

    if (!(target instanceof Node)) {
      return;
    }

    if (!mobileMenuRef.current?.contains(target)) {
      handleCloseMenu();
    }
  });

  const handleEscape = useEffectEvent((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      handleCloseMenu();
    }
  });

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    document.addEventListener('pointerdown', handlePointerOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handlePointerOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [handleEscape, handlePointerOutside, isMenuOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 980px)');

    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (!event.matches) {
        handleCloseMenu();
      }
    };

    mediaQuery.addEventListener('change', handleViewportChange);

    if (!mediaQuery.matches) {
      handleCloseMenu();
    }

    return () => {
      mediaQuery.removeEventListener('change', handleViewportChange);
    };
  }, []);

  return (
    <>
      <header className="property-header" ref={mobileMenuRef}>
        <a className="property-logo" href="#" aria-label="Tonomo home">
          <img className="property-logo__svg" src="/assets/tonomo-logo.svg" alt="" aria-hidden="true" />
        </a>

        <nav className="property-nav" aria-label="Primary navigation">
          {navigationItems.map((item) => (
            <a className="property-nav__link" href={item.href} key={item.href}>
              <span>{item.label}</span>
              {item.hasMenu ? <DropdownIcon /> : null}
            </a>
          ))}
        </nav>

        <div className="property-actions">
          <Button className="property-button property-button--outline" href="#documents">
            Documents
          </Button>
          <Button className="property-button property-button--dark" href="#contact">
            Contact
          </Button>
        </div>

        <Button
          className="property-menu-button"
          aria-expanded={isMenuOpen}
          aria-controls="property-mobile-menu"
          aria-label="Toggle navigation"
          icon={<MenuOutlined />}
          onClick={handleToggleMenu}
        />

        <div
          className="property-mobile-panel"
          id="property-mobile-menu"
          aria-hidden={!isMenuOpen}
          data-open={isMenuOpen}
        >
          <nav className="property-mobile-panel__links" aria-label="Mobile navigation">
            {navigationItems.map((item) => (
              <a href={item.href} key={item.href} onClick={handleCloseMenu}>
                {item.label}
              </a>
            ))}
            <a href="#documents" onClick={handleCloseMenu}>
              Documents
            </a>
          </nav>

          <Button className="property-mobile-panel__cta" href="#contact" onClick={handleCloseMenu}>
            Contact
          </Button>
        </div>
      </header>
    </>
  );
}
