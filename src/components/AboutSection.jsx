import React from 'react';
import { HeartHandshake, Flame, Sparkles, Home } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { ImageWithFallback } from './ImageWithFallback.jsx';

export const AboutSection = () => {
  const valueIcons = [
    <HeartHandshake key="heart" className="w-5 h-5 text-[#C26343]" />,
    <Flame key="flame" className="w-5 h-5 text-[#C26343]" />,
    <Sparkles key="sparkles" className="w-5 h-5 text-[#C26343]" />,
    <Home key="home" className="w-5 h-5 text-[#C26343]" />,
  ];

  return (
    <section id="story" className="py-16 md:py-24 bg-[#F5EFEB]/50 border-t border-[#EADBCE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="max-w-3xl mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
            Our Story & Craft
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1A1310] tracking-tight leading-tight">
            {CAFE_CONFIG.story.title}
          </h2>
          <p className="text-lg text-[#4E3A2F] mt-4 leading-relaxed font-serif italic">
            "{CAFE_CONFIG.story.leadParagraph}"
          </p>
        </div>

        {/* Narrative & Visual Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Visual Composition with 2 overlapping editorial photos */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] border border-[#EADBCE] shadow-sm">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=80"
                alt="Cozy sunlit corner of The Daily Grind Café with mid-century furniture and warm books"
                fallbackTitle="Café Reading Corner"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1310]/50 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[11px] uppercase tracking-wider text-[#EADBCE] font-medium block">
                  The Reading Room
                </span>
                <p className="text-sm font-serif">
                  Natural oak tables, warm daylight, and a quiet haven away from screens.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#EADBCE]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?auto=format&fit=crop&w=600&q=80"
                  alt="Barista measuring freshly roasted whole coffee beans with copper scoop"
                  fallbackTitle="Small Batch Roasting"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#EADBCE]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80"
                  alt="Golden croissants cooling on bakery rack"
                  fallbackTitle="Artisan Bakery"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Story Prose */}
          <div className="lg:col-span-6 space-y-6 text-sm sm:text-base text-[#4E3A2F] leading-relaxed">
            {CAFE_CONFIG.story.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

            <div className="pt-4 border-t border-[#EADBCE]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#EADBCE] flex items-center justify-center text-sm font-serif font-bold text-[#1A1310]">
                  EST.
                </div>
                <div>
                  <h4 className="text-base font-serif font-bold text-[#1A1310]">
                    The Daily Grind Roastery & Kitchen
                  </h4>
                  <p className="text-xs text-[#7A6455]">
                    Founded {CAFE_CONFIG.brand.foundedYear} · Indiranagar, Bengaluru
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Pillars / Core Values */}
        <div className="mt-16 pt-12 border-t border-[#EADBCE]">
          <h3 className="text-xl font-serif font-bold text-[#1A1310] mb-8 text-center sm:text-left">
            The Principles Behind Every Cup
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CAFE_CONFIG.story.values.map((val, idx) => (
              <div
                key={val.title}
                className="bg-[#FAF8F5] p-6 rounded-2xl border border-[#EADBCE] space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F5EFEB] flex items-center justify-center">
                  {valueIcons[idx % valueIcons.length]}
                </div>
                <h4 className="text-base font-serif font-bold text-[#1A1310]">
                  {val.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#4E3A2F] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
