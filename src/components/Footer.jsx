import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Instagram, Facebook, Twitter, Music, ArrowUp } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu & Roastery', path: '/menu' },
    { name: 'Our Story', path: '/story' },
    { name: 'Photo Gallery', path: '/gallery' },
    { name: 'Order Ahead', path: '/order' },
    { name: 'Reserve Table', path: '/reservations' },
    { name: 'Visit Us & Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-[#1A1310] text-[#FAF8F5] pt-16 pb-12 border-t border-[#382921]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#382921]">
          
          {/* Brand & Manifesto */}
          <div className="lg:col-span-5 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group">
              <span className="w-8 h-8 rounded-full bg-[#C26343] flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                <Coffee className="w-4 h-4" />
              </span>
              <span className="text-xl font-serif font-bold tracking-tight text-white group-hover:text-[#EADBCE] transition-colors">
                {CAFE_CONFIG.brand.name}
              </span>
            </Link>

            <p className="text-sm text-[#D8C3B0] leading-relaxed max-w-sm">
              {CAFE_CONFIG.brand.shortBio}
            </p>

            <div className="pt-2 text-xs text-[#8C7667]">
              <span>Chikmagalur & Coorg Single-Estate Lots · Roasted Weekly in Small Batches</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#C26343]">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-[#D8C3B0]">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links & Hours */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#C26343]">
              Hours & Social
            </h4>
            <p className="text-xs text-[#D8C3B0] leading-relaxed">
              Mon – Fri: 07:30 AM – 10:30 PM<br />
              Sat – Sun: 08:00 AM – 11:00 PM
            </p>

            {/* Social Link Placeholders */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={CAFE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile placeholder"
                className="w-9 h-9 rounded-full bg-[#261C17] hover:bg-[#C26343] text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={CAFE_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook page placeholder"
                className="w-9 h-9 rounded-full bg-[#261C17] hover:bg-[#C26343] text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={CAFE_CONFIG.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter profile placeholder"
                className="w-9 h-9 rounded-full bg-[#261C17] hover:bg-[#C26343] text-white flex items-center justify-center transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href={CAFE_CONFIG.socialLinks.spotify}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Café playlist placeholder"
                className="w-9 h-9 rounded-full bg-[#261C17] hover:bg-[#C26343] text-white flex items-center justify-center transition-colors"
              >
                <Music className="w-4 h-4" />
              </a>
            </div>

            <p className="text-[11px] text-[#8C7667]">
              Listen to our quiet acoustic playlist while enjoying your brew.
            </p>
          </div>

        </div>

        {/* Bottom Bar & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C7667]">
          <div>
            <p>© {new Date().getFullYear()} {CAFE_CONFIG.brand.name}. {CAFE_CONFIG.sampleNoticeText}</p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
