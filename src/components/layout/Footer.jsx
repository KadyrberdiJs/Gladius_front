import React from 'react';
import { Link } from 'react-router-dom';
import { UI_TEXT } from '../../utils/constants';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} container`}>
        <div className={styles.top}>
          <Link to="/" className={styles.logo}>
            GLADIUS
          </Link>
          <div className={styles.nav}>
            <Link to="/catalog/men">{UI_TEXT.nav.men}</Link>
            <Link to="/catalog/women">{UI_TEXT.nav.women}</Link>
            <Link to="/catalog/universal">{UI_TEXT.nav.universal}</Link>
          </div>
        </div>
        
        <div className={styles.divider}></div>
        
        <div className={styles.bottom}>
          <p className={styles.copyright}>{UI_TEXT.footer.copyright}</p>
          <div className={styles.location}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{UI_TEXT.footer.location}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
