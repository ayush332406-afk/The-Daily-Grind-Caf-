import React from 'react';
import { Link } from 'react-router-dom';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { ImageWithFallback } from '../components/ImageWithFallback.jsx';
import { Coffee, Award, Sparkles, Heart, Compass, CheckCircle2, ArrowRight } from 'lucide-react';

export const StoryPage = () => {
  const story = CAFE_CONFIG.story;

  return (
    <div className="py-12 md:py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Story Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
            The Philosophy of The Daily Grind
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-[#1A1310] tracking-tight">
            Rooted in Soil, Dedicated to the Slow Ritual
          </h1>
          <p className="text-base sm:text-lg text-[#4E3A2F] mt-5 leading-relaxed font-serif italic">
            "{story.leadParagraph}"
          </p>
        </div>

        {/* Hero Photo Collage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-20 items-stretch">
          <div className="md:col-span-8 rounded-3xl overflow-hidden shadow-md aspect-[16/10] bg-[#EADBCE]">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=80"
              alt="Single origin coffee beans ripening on estate branch"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-4 rounded-3xl overflow-hidden shadow-md aspect-[4/5] bg-[#EADBCE]">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80"
              alt="Barista brewing single origin pour-over"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Chapters */}
        <div className="max-w-4xl mx-auto space-y-16 mb-20">
          
          {/* Chapter 1 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#1A1310] text-white flex items-center justify-center text-xs font-bold font-mono">
                01
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1310]">
                Shade-Grown Arabica from the Western Ghats
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4E3A2F] leading-relaxed pl-11">
              {story.paragraphs[0]}
            </p>
          </div>

          {/* Chapter 2 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#1A1310] text-white flex items-center justify-center text-xs font-bold font-mono">
                02
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1310]">
                Calibrated Extraction & Morning Baking
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4E3A2F] leading-relaxed pl-11">
              {story.paragraphs[1]}
            </p>
          </div>

          {/* Chapter 3 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-[#1A1310] text-white flex items-center justify-center text-xs font-bold font-mono">
                03
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1310]">
                A Living Room for Indiranagar
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4E3A2F] leading-relaxed pl-11">
              {story.paragraphs[2]}
            </p>
          </div>

        </div>

        {/* The 4 Guiding Pillars */}
        <div className="bg-white rounded-3xl border border-[#EADBCE] p-8 sm:p-12 mb-20 shadow-xs">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
              Our Commitments
            </span>
            <h3 className="text-2xl sm:text-4xl font-serif font-bold text-[#1A1310]">
              The Four Pillars of Our Roastery
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {story.values.map((val, idx) => (
              <div key={val.title} className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#EADBCE] space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#C26343] text-white flex items-center justify-center font-bold text-xs">
                    0{idx + 1}
                  </span>
                  <h4 className="font-serif font-bold text-lg text-[#1A1310]">
                    {val.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-[#4E3A2F] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action bar */}
        <div className="text-center space-y-6 max-w-xl mx-auto">
          <h3 className="font-serif font-bold text-2xl text-[#1A1310]">
            Taste the Craft in Person
          </h3>
          <p className="text-xs sm:text-sm text-[#4E3A2F]">
            We invite you to pull up an armchair, order a freshly calibrated pour-over, and take a breather.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#1A1310] hover:bg-[#C26343] rounded-full transition-colors"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/reservations"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#1A1310] bg-[#EADBCE]/60 hover:bg-[#EADBCE] rounded-full transition-colors"
            >
              <span>Reserve a Table</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
