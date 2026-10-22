import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Coffee, Calendar, ShoppingBag } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';

export const Navbar = ({ onOpenReservation }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Our Story', path: '/story' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Order Ahead', path: '/order' },
    { name: 'Visit Us', path: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EADBCE] shadow-xs'
          : 'bg-[#FAF8F5] border-b border-[#F5EFEB]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-20">
          
          {/* Zone 1: Brand Wordmark (Single text element in display face) */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-xl font-bold font-serif tracking-tight text-[#261C17] hover:text-[#C26343] transition-colors whitespace-nowrap shrink-0"
          >
            <span className="w-8 h-8 rounded-full bg-[#EADBCE] flex items-center justify-center text-[#C26343]">
              <Coffee className="w-4 h-4 stroke-[2]" />
            </span>
            <span>{CAFE_CONFIG.brand.name}</span>
          </Link>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4E3A2F]">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `transition-colors whitespace-nowrap shrink-0 relative py-1 hover:text-[#C26343] ${
                    isActive
                      ? 'text-[#C26343] font-semibold after:w-full'
                      : 'after:w-0'
                  } after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#C26343] hover:after:w-full after:transition-all after:duration-200`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary Actions */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <Link
              to="/order"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#261C17] hover:text-[#C26343] hover:bg-[#F5EFEB] rounded-full transition-colors whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Order</span>
            </Link>

            <button
              type="button"
              onClick={onOpenReservation}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#261C17] hover:bg-[#C26343] active:bg-[#A85033] rounded-full transition-colors whitespace-nowrap shrink-0 shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C26343]"
              aria-label="Open table reservation form"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Reserve a Table</span>
            </button>
          </div>

          {/* Mobile hamburger toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onOpenReservation}
              className="sm:hidden px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#261C17] rounded-full"
            >
              Reserve
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#261C17] hover:bg-[#EADBCE]/50 transition-colors focus-visible:outline-2 focus-visible:outline-[#C26343]"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#EADBCE] bg-[#FAF8F5] px-4 pt-3 pb-6 shadow-md animate-in slide-in-from-top-2 duration-150">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EADBCE]/60 text-[#C26343] font-semibold'
                      : 'text-[#261C17] hover:bg-[#F5EFEB] hover:text-[#C26343]'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div className="pt-3 mt-2 border-t border-[#EADBCE] space-y-2">
              <Link
                to="/order"
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-[#1A1310] bg-[#EADBCE]/60 hover:bg-[#EADBCE] rounded-lg transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Ahead for Pickup</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenReservation();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold uppercase tracking-wider text-white bg-[#261C17] hover:bg-[#C26343] rounded-lg transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve a Table</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
