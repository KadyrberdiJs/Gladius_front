import React from 'react';
import { NavLink } from 'react-router-dom';
import { UI_TEXT } from '../../utils/constants';
import styles from './MobileMenu.module.css';
import { motion, AnimatePresence } from 'framer-motion';

const MobileMenu = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div 
            className={styles.menu}
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className={styles.header}>
              <span className={styles.logo}>GLADIUS</span>
              <button className={styles.closeBtn} onClick={onClose}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <nav className={styles.nav}>
              <NavLink to="/catalog/men" onClick={onClose}>{UI_TEXT.nav.men}</NavLink>
              <NavLink to="/catalog/women" onClick={onClose}>{UI_TEXT.nav.women}</NavLink>
              <NavLink to="/catalog/universal" onClick={onClose}>{UI_TEXT.nav.universal}</NavLink>
              <NavLink to="/catalog/all" onClick={onClose}>{UI_TEXT.nav.all}</NavLink>
            </nav>

            <div className={styles.footer}>
              <NavLink to="/profile" onClick={onClose} className={styles.footerLink}>Profil</NavLink>
              <NavLink to="/cart" onClick={onClose} className={styles.footerLink}>Sebet</NavLink>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
