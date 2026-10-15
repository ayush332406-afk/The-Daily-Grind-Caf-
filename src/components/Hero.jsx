import React, { useState } from 'react';
import { ArrowDown, Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { ImageWithFallback } from './ImageWithFallback.jsx';

export const Hero = ({ onOpenReservation }) => {
  // Curated moments for the compact right-side visual showcase
  const showcaseMoments = [
    {
      id: 'interior',
      title: 'Sunlit Reading Room',
      subtitle: 'Indiranagar sanctuary',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'brew',
      title: 'Manual Pour-Over Bar',
      subtitle: 'Chikmagalur micro-lots',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'bakery',
      title: 'Dawn Sourdough Bakes',
      subtitle: '27-layer butter croissants',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=80',
    },
  ];

  const [activeMomentIndex, setActiveMomentIndex] = useState(0);
  const activeMoment = showcaseMoments[activeMomentIndex];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-6 pb-14 md:pt-10 md:pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Subtle Concept Badge */}
        <div className="mb-6 inline-flex items-center gap-2 text-xs text-[#7A6455] bg-[#F5EFEB] border border-[#EADBCE] rounded-full px-3.5 py-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C26343]"></span>
          <span>Sample Portfolio Showcase · Independent Specialty Coffee House · MERN Stack</span>
        </div>

        {/* Balanced Hero Grid: 7 cols for Editorial Focus, 5 cols for Compact Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Primary Editorial Content (Visual Focus) */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#1A1310] tracking-tight leading-[1.12] text-balance">
              Good Coffee.<br />
              <span className="text-[#C26343] italic font-normal">Slow Mornings.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#4E3A2F] leading-relaxed max-w-xl">
              {CAFE_CONFIG.brand.subheading}
            </p>

            {/* Quick feature tags */}
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#7A6455] pt-1">
              <span>Chikmagalur & Coorg Estates</span>
              <span aria-hidden="true">·</span>
              <span>In-House Sourdough Bakes</span>
              <span aria-hidden="true">·</span>
              <span>Fresh Micro-Batches</span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollTo('menu')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#261C17] hover:bg-[#C26343] text-white text-xs sm:text-sm font-semibold tracking-wide rounded-full transition-all duration-200 shadow-xs hover:shadow-sm cursor-pointer"
              >
                <span>Explore Our Menu</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenReservation}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C26343] hover:bg-[#A85033] text-white text-xs sm:text-sm font-semibold tracking-wide rounded-full transition-all duration-200 shadow-xs hover:shadow-sm cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve a Table</span>
              </button>

              <button
                type="button"
                onClick={() => scrollTo('location')}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-transparent hover:bg-[#EADBCE]/40 text-[#261C17] border border-[#EADBCE] text-xs sm:text-sm font-semibold tracking-wide rounded-full transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#C26343]" />
                <span>Find Us</span>
              </button>
            </div>

            {/* Service & Hours indicator */}
            <div className="flex items-center gap-2.5 pt-2 text-xs text-[#7A6455]">
              <Clock className="w-4 h-4 text-[#C26343] shrink-0" />
              <span>Open today: 07:30 AM – 10:30 PM · Indiranagar, Bengaluru</span>
            </div>
          </div>

          {/* Right Column: Compact, Proportionate Photography Window & Thumbnail Strip */}
          <div className="lg:col-span-5 w-full">
            <div className="bg-[#FAF8F5] p-3 sm:p-4 rounded-2xl border border-[#EADBCE] shadow-xs space-y-3">
              
              {/* Main Photo Frame (Proportionate, doesn't overwhelm or clip content) */}
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-[#EADBCE]">
                <ImageWithFallback
                  src={activeMoment.image}
                  alt={activeMoment.title}
                  fallbackTitle={activeMoment.title}
                  className="w-full h-full object-cover transition-all duration-500 ease-out"
                />

                {/* Subtle, non-distracting bottom caption */}
                <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-[#1A1310]/80 via-[#1A1310]/30 to-transparent text-white flex items-end justify-between">
                  <div>
                    <p className="text-xs font-serif font-bold text-white leading-tight">
                      {activeMoment.title}
                    </p>
                    <p className="text-[11px] text-[#FAF8F5]/80">
                      {activeMoment.subtitle}
                    </p>
                  </div>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-black/40 rounded backdrop-blur-xs text-[#EADBCE]">
                    0{activeMomentIndex + 1} / 03
                  </span>
                </div>
              </div>

              {/* Compact, elegant thumbnail strip (Replaces bulky sliders) */}
              <div className="grid grid-cols-3 gap-2">
                {showcaseMoments.map((moment, idx) => {
                  const isActive = idx === activeMomentIndex;
                  return (
                    <button
                      key={moment.id}
                      type="button"
                      onClick={() => setActiveMomentIndex(idx)}
                      className={`group text-left p-1.5 rounded-lg border transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'border-[#C26343] bg-[#F5EFEB]'
                          : 'border-transparent hover:border-[#EADBCE] hover:bg-[#FAF8F5]'
                      }`}
                      aria-label={`View ${moment.title}`}
                    >
                      <div className="relative aspect-[16/10] rounded overflow-hidden bg-[#EADBCE] mb-1">
                        <img
                          src={moment.image}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <p className="text-[11px] font-semibold text-[#1A1310] truncate leading-tight">
                        {moment.title}
                      </p>
                    </button>
                  );
                })}
              </div>

            </div>
          </div>

        </div>

        {/* Feature strip below hero */}
        <div className="mt-12 pt-8 border-t border-[#EADBCE] grid grid-cols-2 md:grid-cols-4 gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-wider text-[#8C7667] font-medium">Coffee Philosophy</span>
            <p className="text-sm font-semibold text-[#1A1310]">100% Shade-Grown Arabica</p>
          </div>
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-wider text-[#8C7667] font-medium">Bakery Craft</span>
            <p className="text-sm font-semibold text-[#1A1310]">Slow Fermented Sourdough</p>
          </div>
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-wider text-[#8C7667] font-medium">Atmosphere</span>
            <p className="text-sm font-semibold text-[#1A1310]">Quiet Work & Reading Friendly</p>
          </div>
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-wider text-[#8C7667] font-medium">Location</span>
            <p className="text-sm font-semibold text-[#1A1310]">Indiranagar, Bengaluru</p>
          </div>
        </div>

      </div>
    </section>
  );
};
