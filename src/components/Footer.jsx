import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-white pt-16 pb-8 md:pt-24 md:pb-12 px-8 md:px-16 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-16 mb-8 md:mb-12">
          <div className="flex flex-col gap-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-medium border-b border-white/20 pb-4">Contact</h4>
            <ul className="text-xs tracking-[0.1em] text-[#777777] flex flex-col gap-3 font-light">
              <li>Customer Service</li>
              <li>Shipping & Returns</li>
              <li>Find a Boutique</li>
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-medium border-b border-white/20 pb-4">Collections</h4>
            <ul className="text-xs tracking-[0.1em] text-[#777777] flex flex-col gap-3 font-light">
              <li>Universal</li>
              <li>Men</li>
              <li>Women</li>
            </ul>
          </div>

          <div className="flex flex-col gap-8 md:items-end">
            <h2 className="text-3xl font-serif tracking-[0.15em] italic">GLADIUS</h2>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#777777] font-light max-w-[200px] md:text-right italic">
              Excellence defined by scent since 2024.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
