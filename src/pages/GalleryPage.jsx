import React, { useState, useEffect } from 'react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { ImageWithFallback } from '../components/ImageWithFallback.jsx';
import { Sparkles, X, ChevronLeft, ChevronRight, Instagram, ZoomIn } from 'lucide-react';

export const GalleryPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);

  const galleryItems = CAFE_CONFIG.galleryItems || [
    {
      id: 'g1',
      title: 'Precision Pour-Over Bar',
      category: 'coffee',
      categoryLabel: 'Coffee & Brewing',
      aspect: 'tall',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80',
      caption: 'Barista dialing in washed Arabica at 93°C water temperature for crystal-clear clarity.',
    },
    {
      id: 'g2',
      title: 'Sunlit Reading Nook',
      category: 'interior',
      categoryLabel: 'Interiors',
      aspect: 'wide',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
      caption: 'Warm morning light across our communal oak reading tables and botanical greenery.',
    },
    {
      id: 'g3',
      title: '48-Hour Sourdough Croissants',
      category: 'bakery',
      categoryLabel: 'Bakery & Food',
      aspect: 'square',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
      caption: 'Slow-laminated French butter pastries emerging golden from the stone ovens.',
    },
    {
      id: 'g4',
      title: 'Latte Art Mastery',
      category: 'coffee',
      categoryLabel: 'Coffee & Brewing',
      aspect: 'square',
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
      caption: 'Velvety micro-foam rosetta poured over a rich double shot of Chikmagalur espresso.',
    },
    {
      id: 'g5',
      title: 'Artisan Espresso Counter',
      category: 'interior',
      categoryLabel: 'Interiors',
      aspect: 'tall',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
      caption: 'Custom dual-boiler chrome setup framed by warm timber and hand-painted terracotta tile.',
    },
    {
      id: 'g6',
      title: 'Morning Pain au Chocolat',
      category: 'bakery',
      categoryLabel: 'Bakery & Food',
      aspect: 'wide',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80',
      caption: 'Filled with 70% single-origin Kerala dark chocolate batons.',
    },
    {
      id: 'g7',
      title: 'Kyoto-Style Slow Drip Tower',
      category: 'coffee',
      categoryLabel: 'Coffee & Brewing',
      aspect: 'tall',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80',
      caption: '12-hour cold atmospheric extraction yielding a smooth, chocolate-forward elixir.',
    },
    {
      id: 'g8',
      title: 'Communal Long Table',
      category: 'interior',
      categoryLabel: 'Interiors',
      aspect: 'square',
      image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=800&q=80',
      caption: 'A welcoming space for conversation, reading, and shared slow mornings.',
    },
  ];

  const categories = [
    { key: 'all', label: 'All Photographs' },
    { key: 'coffee', label: 'Coffee & Brewing' },
    { key: 'bakery', label: 'Bakery & Pastries' },
    { key: 'interior', label: 'Atmosphere & Spaces' },
  ];

  const filteredItems = galleryItems.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (selectedPhotoIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPhotoIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedPhotoIndex((prev) => (prev + 1) % filteredItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedPhotoIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIndex, filteredItems.length]);

  const activePhoto = selectedPhotoIndex !== null ? filteredItems[selectedPhotoIndex] : null;

  return (
    <div className="py-12 md:py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
            Visual Journal
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-[#1A1310] tracking-tight">
            The Gallery
          </h1>
          <p className="text-sm sm:text-base text-[#4E3A2F] mt-4 leading-relaxed">
            Glimpses of daily life at The Daily Grind: steam ascending from pour-over kettles, golden sourdough straight from the oven, and sun-dappled reading corners in Indiranagar.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => {
                setActiveCategory(cat.key);
                setSelectedPhotoIndex(null);
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeCategory === cat.key
                  ? 'bg-[#1A1310] text-white shadow-xs'
                  : 'bg-white text-[#4E3A2F] hover:bg-[#EADBCE] border border-[#EADBCE]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Bento / Masonry Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id || index}
              onClick={() => setSelectedPhotoIndex(index)}
              className="group relative rounded-3xl overflow-hidden bg-[#EADBCE] shadow-xs hover:shadow-xl transition-all duration-300 aspect-[4/3] cursor-pointer"
            >
              <ImageWithFallback
                src={item.image || item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#EADBCE] mb-1">
                  {item.categoryLabel}
                </span>
                <h3 className="font-serif font-bold text-base sm:text-lg text-white">
                  {item.title}
                </h3>
                <p className="text-xs text-[#FAF8F5]/90 mt-1 line-clamp-2">
                  {item.caption}
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-xs text-[#EADBCE]">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>Click to expand</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram Community Notice */}
        <div className="mt-16 text-center space-y-3 p-8 rounded-3xl bg-white border border-[#EADBCE]">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C26343]">
            <Instagram className="w-4 h-4" />
            <span>Tag Us On Instagram</span>
          </div>
          <h3 className="font-serif font-bold text-xl text-[#1A1310]">
            #TheDailyGrindBlr
          </h3>
          <p className="text-xs sm:text-sm text-[#4E3A2F] max-w-md mx-auto">
            Share your unhurried morning cup, morning pastry slice, or quiet reading nook with our Bengaluru community.
          </p>
        </div>

      </div>

      {/* Full-Screen Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedPhotoIndex(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedPhotoIndex(null)}
              className="absolute -top-12 right-0 sm:top-4 sm:right-4 z-10 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors cursor-pointer"
              aria-label="Close photo view"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Arrows */}
            <button
              type="button"
              onClick={() =>
                setSelectedPhotoIndex(
                  (selectedPhotoIndex - 1 + filteredItems.length) % filteredItems.length
                )
              }
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={() =>
                setSelectedPhotoIndex((selectedPhotoIndex + 1) % filteredItems.length)
              }
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors cursor-pointer"
              aria-label="Next photo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Photo Container */}
            <div className="w-full max-h-[75vh] flex items-center justify-center overflow-hidden rounded-2xl bg-black">
              <img
                src={activePhoto.image || activePhoto.imageUrl}
                alt={activePhoto.title}
                className="max-h-[75vh] max-w-full object-contain"
              />
            </div>

            {/* Caption Strip */}
            <div className="w-full bg-[#1A1310] text-white p-4 sm:p-5 rounded-b-2xl mt-1 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#C26343]">
                  {activePhoto.categoryLabel}
                </span>
                <h4 className="font-serif font-bold text-base sm:text-lg">
                  {activePhoto.title}
                </h4>
                <p className="text-xs text-[#D8C3B0] mt-0.5">
                  {activePhoto.caption}
                </p>
              </div>
              <span className="text-xs font-mono text-[#8C7667] shrink-0">
                {selectedPhotoIndex + 1} of {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
