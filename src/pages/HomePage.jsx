import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Hero } from '../components/Hero.jsx';
import { FeaturedFavourites } from '../components/FeaturedFavourites.jsx';
import { ReviewsSection } from '../components/ReviewsSection.jsx';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { ArrowRight, Coffee, Sparkles, MapPin, Clock, Calendar, ShoppingBag } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback.jsx';

export const HomePage = ({ onOpenReservation, onSelectItem, menuItems = [] }) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-0">
      {/* 1. Hero Section */}
      <Hero onOpenReservation={onOpenReservation} />

      {/* 2. Curated Signature Favourites */}
      <FeaturedFavourites
        items={menuItems}
        onSelectItem={onSelectItem}
        onExploreFullMenu={() => navigate('/menu')}
      />

      {/* 3. The Ritual / Philosophy Teaser */}
      <section className="py-20 bg-[#FAF8F5] border-y border-[#EADBCE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-6 order-2 lg:order-1 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3] bg-[#EADBCE]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=80"
                  alt="Barista precision pour-over bar"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating aesthetic pill */}
              <div className="absolute -bottom-6 -right-6 sm:bottom-6 sm:right-6 bg-white/95 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-[#EADBCE] shadow-lg max-w-xs">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#C26343] block">
                  Weekly Roast
                </span>
                <p className="font-serif font-bold text-sm text-[#1A1310] mt-0.5">
                  Chikmagalur Red Honey Micro-Lot
                </p>
                <p className="text-[11px] text-[#7A6455] mt-1">
                  1,250m elevation · Notes of orange blossom & candied fig
                </p>
              </div>
            </div>

            {/* Editorial Copy Column */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C26343]">
                <Coffee className="w-4 h-4" />
                <span>Our Philosophy</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1A1310] tracking-tight leading-tight">
                Good Coffee.<br />Slow Mornings.
              </h2>

              <p className="text-sm sm:text-base text-[#4E3A2F] leading-relaxed">
                {CAFE_CONFIG.story.leadParagraph}
              </p>

              <div className="grid grid-cols-2 gap-6 pt-2 border-t border-[#EADBCE]">
                <div>
                  <span className="font-serif font-bold text-2xl sm:text-3xl text-[#1A1310]">100%</span>
                  <p className="text-xs text-[#7A6455] mt-1">Single-Estate Indian Arabica</p>
                </div>
                <div>
                  <span className="font-serif font-bold text-2xl sm:text-3xl text-[#1A1310]">48 Hr</span>
                  <p className="text-xs text-[#7A6455] mt-1">Sourdough Fermentation</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/story"
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#1A1310] hover:bg-[#C26343] rounded-full transition-colors cursor-pointer"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#1A1310] bg-[#EADBCE]/60 hover:bg-[#EADBCE] rounded-full transition-colors cursor-pointer"
                >
                  <span>Explore Menu</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. The Craftsmanship & Brewing Discipline */}
      <section className="py-20 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
              The Daily Ritual
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1310] tracking-tight">
              Three Disciplines of Our Bar
            </h2>
            <p className="text-xs sm:text-sm text-[#4E3A2F] mt-3 leading-relaxed">
              Precision in every gram, millimeter of foam, and degree of water temperature.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-7 rounded-3xl border border-[#EADBCE] shadow-xs flex flex-col justify-between space-y-5">
              <div>
                <span className="text-xs font-mono font-bold text-[#C26343] block mb-2">
                  01 · Extraction
                </span>
                <h3 className="font-serif font-bold text-xl text-[#1A1310]">
                  The Dawn Dial-In
                </h3>
                <p className="text-xs sm:text-sm text-[#4E3A2F] mt-2.5 leading-relaxed">
                  Every morning at 06:45 AM, our lead barista tests four extractions on our dual-boiler machine. Grind sizes and water pressure are calibrated to the day’s ambient humidity.
                </p>
              </div>
              <div className="pt-4 border-t border-[#F5EFEB] flex items-center justify-between text-[11px] text-[#7A6455]">
                <span>Parameter: 93.5°C Bloom</span>
                <span className="font-medium text-[#C26343]">9.2 Bars Pressure</span>
              </div>
            </div>

            <div className="bg-white p-7 rounded-3xl border border-[#EADBCE] shadow-xs flex flex-col justify-between space-y-5">
              <div>
                <span className="text-xs font-mono font-bold text-[#C26343] block mb-2">
                  02 · Viennoiserie
                </span>
                <h3 className="font-serif font-bold text-xl text-[#1A1310]">
                  27-Layer Butter Lamination
                </h3>
                <p className="text-xs sm:text-sm text-[#4E3A2F] mt-2.5 leading-relaxed">
                  Our sourdough pastries undergo 48 hours of slow, cold-retard fermentation. Laminated by hand with French cultured butter, baked fresh in small batches throughout the morning.
                </p>
              </div>
              <div className="pt-4 border-t border-[#F5EFEB] flex items-center justify-between text-[11px] text-[#7A6455]">
                <span>Cold Fermentation: 48 Hrs</span>
                <span className="font-medium text-[#C26343]">French Butter 84%</span>
              </div>
            </div>

            <div className="bg-white p-7 rounded-3xl border border-[#EADBCE] shadow-xs flex flex-col justify-between space-y-5">
              <div>
                <span className="text-xs font-mono font-bold text-[#C26343] block mb-2">
                  03 · Cold Extraction
                </span>
                <h3 className="font-serif font-bold text-xl text-[#1A1310]">
                  Kyoto Atmospheric Drip
                </h3>
                <p className="text-xs sm:text-sm text-[#4E3A2F] mt-2.5 leading-relaxed">
                  Single drops of ice-chilled water filter through Coorg washed micro-lots across 12 unhurried hours. Produces zero harsh astringency with deep cocoa and blackcurrant notes.
                </p>
              </div>
              <div className="pt-4 border-t border-[#F5EFEB] flex items-center justify-between text-[11px] text-[#7A6455]">
                <span>Rate: 1 Drop / 3 Sec</span>
                <span className="font-medium text-[#C26343]">12-Hour Extraction</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Atmosphere & Gallery Snippet */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
                Atmosphere & Space
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1310]">
                A Sunlit Sanctuary in Indiranagar
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C26343] hover:text-[#A85033] transition-colors"
            >
              <span>View Full Gallery ({CAFE_CONFIG.galleryItems?.length || 10} Photos)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl overflow-hidden shadow-sm aspect-[4/3] group relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80"
                alt="Café interior sunlight and timber seating"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex items-end">
                <span className="text-white text-xs font-medium">Sunlit Reading Corner</span>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-sm aspect-[4/3] group relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80"
                alt="Specialty espresso bar counter"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex items-end">
                <span className="text-white text-xs font-medium">The Brew Bar & Custom Machine</span>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-sm aspect-[4/3] group relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80"
                alt="Fresh baked sourdough pastries"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex items-end">
                <span className="text-white text-xs font-medium">Morning Pastry Display</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Guest Reflections */}
      <ReviewsSection />

      {/* 6. Visit & Fast Booking Banner */}
      <section className="py-20 bg-[#1A1310] text-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block">
                Plan Your Visit
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
                Ready for an Unhurried Morning?
              </h2>
              <p className="text-sm text-[#D8C3B0] max-w-xl leading-relaxed">
                Find us nestled on 12th Main Road in Indiranagar. Open daily for morning espresso, slow brunch, and evening pour-overs.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-[#EADBCE]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C26343]" />
                  <span>12th Main Rd, HAL 2nd Stage, Indiranagar</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C26343]" />
                  <span>Daily 07:30 AM – 10:30 PM</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3.5">
              <button
                type="button"
                onClick={onOpenReservation}
                className="w-full py-4 px-6 text-xs font-semibold uppercase tracking-wider text-white bg-[#C26343] hover:bg-[#A85033] rounded-2xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve a Morning Table</span>
              </button>

              <Link
                to="/order"
                className="w-full py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#1A1310] bg-[#FAF8F5] hover:bg-[#EADBCE] rounded-2xl transition-colors flex items-center justify-center gap-2 text-center"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Ahead for Pickup</span>
              </Link>

              <Link
                to="/contact"
                className="w-full py-3 px-6 text-xs font-semibold text-center text-[#D8C3B0] hover:text-white transition-colors underline"
              >
                Get Driving Directions & Hours
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
