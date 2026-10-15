import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback.jsx';

export const FeaturedFavourites = ({
  items = [],
  onSelectItem,
  onExploreFullMenu,
}) => {
  const featuredItems = items.filter((item) => item.isFeatured);

  return (
    <section className="py-16 md:py-24 bg-[#F5EFEB]/60 border-y border-[#EADBCE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
              Curated Favourites
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1310] tracking-tight">
              Crafted With Patience
            </h2>
            <p className="text-[#4E3A2F] text-base mt-2 max-w-xl">
              From dawn pour-overs to 27-layer butter croissants, these are the signature recipes our guests return for every morning.
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreFullMenu}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#C26343] hover:text-[#A85033] transition-colors group self-start md:self-auto cursor-pointer"
          >
            <span>View Full Menu & Pricing</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Featured Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {featuredItems.map((item) => (
            <article
              key={item.itemId || item._id || item.id}
              onClick={() => onSelectItem && onSelectItem(item)}
              className="bg-[#FAF8F5] rounded-2xl overflow-hidden border border-[#EADBCE] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group cursor-pointer"
            >
              {/* Image Container with 4:3 aspect ratio */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EADBCE]">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  fallbackTitle={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                {item.badge && (
                  <span className="absolute top-3 left-3 bg-[#1A1310]/80 backdrop-blur-xs text-white text-[11px] font-medium tracking-wide uppercase px-2.5 py-1 rounded-md">
                    {item.badge}
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs text-[#8C7667] font-medium tracking-wide uppercase">
                      {item.categoryLabel}
                    </span>
                    <span className="text-base font-semibold text-[#1A1310] font-mono tabular-nums">
                      ₹{item.priceINR}
                    </span>
                  </div>

                  <h3 className="text-lg font-serif font-bold text-[#1A1310] group-hover:text-[#C26343] transition-colors leading-snug">
                    {item.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#4E3A2F] mt-2 line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {item.notes && (
                  <div className="mt-4 pt-3 border-t border-[#EADBCE]/70 text-[11px] text-[#7A6455] italic">
                    {item.notes}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Pricing Notice */}
        <div className="mt-8 text-center text-xs text-[#8C7667]">
          <span>All prices in Indian Rupees (₹) · Inclusive of all statutory taxes · Plant milks (+₹40) available</span>
        </div>

      </div>
    </section>
  );
};
