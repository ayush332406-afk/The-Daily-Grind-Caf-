import React from 'react';
import { Star, Info } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';

export const ReviewsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-[#F5EFEB]/70 border-t border-[#EADBCE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
            Guest Impressions
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1310] tracking-tight">
            Words From Our Tables
          </h2>

          {/* Explicit Portfolio Sample Notice as instructed */}
          <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EADBCE]/60 text-[11px] text-[#7A6455]">
            <Info className="w-3.5 h-3.5 text-[#C26343] shrink-0" />
            <span>Fictional sample reviews for portfolio demonstration; not genuine customer statements.</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CAFE_CONFIG.sampleReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#FAF8F5] p-7 rounded-2xl border border-[#EADBCE] shadow-xs flex flex-col justify-between relative group hover:border-[#C26343]/50 transition-all duration-200"
            >
              <div>
                {/* Star Rating Row */}
                <div className="flex items-center gap-1 mb-4 text-[#C26343]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C26343]" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-sm sm:text-base text-[#261C17] leading-relaxed italic font-serif">
                  "{rev.comment}"
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="mt-6 pt-4 border-t border-[#EADBCE]">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-[#1A1310]">
                      {rev.customerName}
                    </h4>
                    <p className="text-xs text-[#8C7667]">
                      {rev.roleOrCity}
                    </p>
                  </div>
                  <span className="text-[11px] text-[#A85033] bg-[#F5EFEB] px-2 py-0.5 rounded font-medium">
                    {rev.favouriteItem}
                  </span>
                </div>
                <div className="mt-2 text-[10px] text-[#8C7667]">
                  {rev.date}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
