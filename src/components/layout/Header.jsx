import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { UI_TEXT } from '../../utils/constants';
import styles from './Header.module.css';
import { useCartStore } from '../../store/cartStore';
import MobileMenu from './MobileMenu';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const totalItems = useCartStore(state => state.totalItems);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerClass = `${styles.header} ${isScrolled || !isHome ? styles.solid : styles.transparent}`;

  return (
    <>
    <header className={headerClass}>
      <div className={`${styles.container} container`}>
        <div className={styles.navGroup}>
          <button className={styles.menuBtn} onClick={() => setIsMenuOpen(true)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <div className={styles.desktopNav}>
            <NavLink to="/catalog/men" className={({isActive}) => isActive ? styles.active : ''}>
              {UI_TEXT.nav.men}
            </NavLink>
            <NavLink to="/catalog/women" className={({isActive}) => isActive ? styles.active : ''}>
              {UI_TEXT.nav.women}
            </NavLink>
            <NavLink to="/catalog/universal" className={({isActive}) => isActive ? styles.active : ''}>
              {UI_TEXT.nav.universal}
            </NavLink>
          </div>
        </div>

        <Link to="/" className={styles.logo}>
          GLADIUS
        </Link>

        <div className={styles.iconGroup}>
          <Link to="/catalog/search" className={styles.iconBtn}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </Link>
          <Link to="/profile" className={styles.iconBtn}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </Link>
          <Link to="/cart" className={styles.iconBtn}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
          </Link>
        </div>
      </div>
    </header>
    <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};

export default Header;
