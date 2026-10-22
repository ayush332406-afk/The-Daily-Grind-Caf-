import React from 'react';
import { Star } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';

const DEFAULT_REVIEWS = [
  {
    id: 'rev-1',
    customerName: 'Aarav Mehta',
    roleOrCity: 'Indiranagar Local & Architect',
    comment: 'The pour-over bar here is exceptional. Their Chikmagalur Red Honey extraction has nuanced stone fruit notes rarely captured with such consistency. The natural timber seating and quiet corners make it my daily sanctuary.',
    rating: 5,
    favouriteItem: 'V60 Hand Pour-Over',
    date: 'Recent Patron',
  },
  {
    id: 'rev-2',
    customerName: 'Priyanka Sharma',
    roleOrCity: 'Food Writer & Regular',
    comment: 'Their laminated butter croissants shattered perfectly on the first bite—27 gossamer layers of pure French butter. Paired with their silk flat white, it is comfortably the finest slow breakfast ritual in Bengaluru.',
    rating: 5,
    favouriteItem: 'Laminated Butter Croissant',
    date: 'Weekend Regular',
  },
  {
    id: 'rev-3',
    customerName: 'Vikramaditya Nair',
    roleOrCity: 'Design Consultant',
    comment: 'An unpretentious specialty café that respects coffee as craft rather than a rushed fuel stop. The cold brew tonic on a warm afternoon is an absolute revelation.',
    rating: 5,
    favouriteItem: '24-Hour Cold Brew Tonic',
    date: 'Neighbourhood Guest',
  },
];

export const ReviewsSection = ({ reviews }) => {
  const reviewsList = Array.isArray(reviews) && reviews.length > 0
    ? reviews
    : (Array.isArray(CAFE_CONFIG?.sampleReviews) && CAFE_CONFIG.sampleReviews.length > 0
        ? CAFE_CONFIG.sampleReviews
        : DEFAULT_REVIEWS);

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

          <div className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EADBCE]/50 text-xs text-[#7A6455]">
            <span>Reflections from our morning patrons, neighbourhood readers, and weekend regulars.</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviewsList.map((rev) => {
            const ratingCount = Math.max(1, Math.min(5, Number(rev?.rating) || 5));
            return (
              <div
                key={rev?.id || Math.random()}
                className="bg-[#FAF8F5] p-7 rounded-2xl border border-[#EADBCE] shadow-xs flex flex-col justify-between relative group hover:border-[#C26343]/50 transition-all duration-200"
              >
                <div>
                  {/* Star Rating Row */}
                  <div className="flex items-center gap-1 mb-4 text-[#C26343]">
                    {Array.from({ length: ratingCount }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C26343]" />
                    ))}
                  </div>

                  {/* Quote Text */}
                  <p className="text-sm sm:text-base text-[#261C17] leading-relaxed italic font-serif">
                    "{rev?.comment || 'Delightful coffee and a tranquil ambience.'}"
                  </p>
                </div>

                {/* Reviewer Details */}
                <div className="mt-6 pt-4 border-t border-[#EADBCE]">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-[#1A1310]">
                        {rev?.customerName || 'Café Patron'}
                      </h4>
                      <p className="text-xs text-[#8C7667]">
                        {rev?.roleOrCity || 'Indiranagar, Bengaluru'}
                      </p>
                    </div>
                    {rev?.favouriteItem && (
                      <span className="text-[11px] text-[#A85033] bg-[#F5EFEB] px-2 py-0.5 rounded font-medium">
                        {rev.favouriteItem}
                      </span>
                    )}
                  </div>
                  {rev?.date && (
                    <div className="mt-2 text-[10px] text-[#8C7667]">
                      {rev.date}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
