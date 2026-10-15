import React, { useState, useEffect } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { ImageWithFallback } from './ImageWithFallback.jsx';

export const GallerySection = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    if (selectedImage) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [selectedImage]);

  const filteredGallery = CAFE_CONFIG.galleryItems.filter((item) => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  return (
    <section id="gallery" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
              Visual Chronicle
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1A1310] tracking-tight">
              Life at The Daily Grind
            </h2>
            <p className="text-[#4E3A2F] text-base mt-2 max-w-xl">
              Glimpses of daily morning extractions, flour-dusted pastry prep, and the quiet sunlight streaming into our reading corners.
            </p>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F5EFEB] rounded-xl border border-[#EADBCE] self-start md:self-auto">
            {['all', 'brew', 'bakery', 'space', 'vibe'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
                  activeTab === tab
                    ? 'bg-[#261C17] text-white'
                    : 'text-[#4E3A2F] hover:text-[#1A1310] hover:bg-[#FAF8F5]'
                }`}
              >
                {tab === 'all' ? 'All Glimpses' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item, idx) => {
            const isSpan = idx === 0 || idx === 5;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item)}
                className={`group relative rounded-2xl overflow-hidden border border-[#EADBCE] bg-[#EADBCE] shadow-xs hover:shadow-md cursor-pointer transition-all duration-300 ${
                  isSpan ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-square'
                }`}
              >
                <ImageWithFallback
                  src={item.imageUrl}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                {/* Ambient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1310]/80 via-[#1A1310]/20 to-transparent opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-[#D8C3B0] font-semibold block mb-0.5">
                        {item.category}
                      </span>
                      <h4 className="text-base font-serif font-bold text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#FAF8F5]/80 mt-0.5 line-clamp-1">
                        {item.caption}
                      </p>
                    </div>

                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
                      <ZoomIn className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-[#1A1310]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FAF8F5] rounded-3xl overflow-hidden border border-[#EADBCE] shadow-2xl animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#1A1310]/70 text-white hover:bg-[#1A1310] transition-colors cursor-pointer"
              aria-label="Close photo preview"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="relative aspect-[16/10] bg-[#1A1310]">
              <ImageWithFallback
                src={selectedImage.imageUrl}
                alt={selectedImage.title}
                fallbackTitle={selectedImage.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Modal Details */}
            <div className="p-6 bg-[#FAF8F5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-1">
                  Category: {selectedImage.category}
                </span>
                <h3 className="text-xl font-serif font-bold text-[#1A1310]">
                  {selectedImage.title}
                </h3>
                <p className="text-sm text-[#4E3A2F] mt-1">
                  {selectedImage.caption}
                </p>
              </div>

              <div className="text-xs text-[#8C7667] shrink-0 border-t sm:border-t-0 sm:border-l sm:pl-6 border-[#EADBCE] pt-3 sm:pt-0">
                <span>The Daily Grind Archive</span>
                <span className="block font-mono text-[11px] mt-0.5">High-Resolution Editorial Capture</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
