import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const searchInputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog/search?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ease-in-out px-8 md:px-16 py-6 flex items-center justify-between text-primary ${
        isScrolled || isSearchOpen ? 'bg-pageBg shadow-sm' : 'bg-transparent'
      }`}
    >
      <AnimatePresence>
        {isSearchOpen ? (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-0 bg-pageBg px-8 md:px-16 flex items-center z-[110]"
          >
            <form onSubmit={handleSearchSubmit} className="w-full flex items-center gap-8">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search for fragrances, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent border-none text-2xl font-serif italic focus:outline-none placeholder:text-gray-300"
              />
              <button type="button" onClick={() => setIsSearchOpen(false)} className="text-[10px] uppercase tracking-[0.2em] font-medium opacity-60 hover:opacity-100 transition-opacity">
                Close
              </button>
            </form>
          </motion.div>
        ) : (
          <>
            <div className="flex-1 flex gap-8 items-center text-[11px] uppercase tracking-[0.2em] font-light hidden md:flex">
              <Link to="/catalog/all" className="hover:opacity-60 transition-opacity">All</Link>
              <Link to="/catalog/universal" className="hover:opacity-60 transition-opacity">Universal</Link>
              <Link to="/catalog/men" className="hover:opacity-60 transition-opacity">Men</Link>
              <Link to="/catalog/women" className="hover:opacity-60 transition-opacity">Women</Link>
              <Link to="/about" className="hover:opacity-60 transition-opacity">About</Link>
            </div>

            <Link to="/" className="text-2xl font-serif tracking-[0.15em] flex-none">
              GLADIUS
            </Link>

            <div className="flex-1 flex justify-end gap-6 items-center">
              <button onClick={() => setIsSearchOpen(true)} className="hover:opacity-60 transition-opacity">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </button>
              <Link to="/profile" className="hover:opacity-60 transition-opacity">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </Link>
              <Link to="/cart" className="hover:opacity-60 transition-opacity relative">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </Link>
            </div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
