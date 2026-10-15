import React from 'react';
import { X, MessageCircle } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { ImageWithFallback } from './ImageWithFallback.jsx';

export const ItemModal = ({ item, onClose }) => {
  if (!item) return null;

  const getWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Hello! I'd like to ask about "${item.name}" (₹${item.priceINR}) at The Daily Grind Café. Is it available right now for dine-in or takeaway?`
    );
    return `https://wa.me/${CAFE_CONFIG.contact.whatsappNumber}?text=${text}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1A1310]/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      onClick={onClose}
    >
      <div
        className="relative max-w-lg w-full bg-[#FAF8F5] rounded-3xl overflow-hidden border border-[#EADBCE] shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#1A1310]/60 text-white hover:bg-[#1A1310] transition-colors cursor-pointer"
          aria-label="Close details"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image */}
        <div className="relative aspect-[16/10] bg-[#EADBCE]">
          <ImageWithFallback
            src={item.image}
            alt={item.name}
            fallbackTitle={item.name}
            className="w-full h-full object-cover"
          />
          {item.badge && (
            <span className="absolute bottom-4 left-4 bg-[#FAF8F5]/95 text-[#261C17] text-xs font-semibold px-3 py-1 rounded-full border border-[#EADBCE] shadow-xs">
              {item.badge}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#C26343] font-semibold block mb-1">
                {item.categoryLabel}
              </span>
              <h3 className="text-2xl font-serif font-bold text-[#1A1310]">
                {item.name}
              </h3>
            </div>
            <span className="text-2xl font-bold text-[#1A1310] font-mono tabular-nums shrink-0">
              ₹{item.priceINR}
            </span>
          </div>

          <p className="text-sm text-[#4E3A2F] leading-relaxed">
            {item.description}
          </p>

          {item.notes && (
            <div className="p-3.5 rounded-xl bg-[#F5EFEB] border border-[#EADBCE] text-xs text-[#7A6455]">
              <span className="font-semibold text-[#1A1310] block mb-0.5">Tasting & Origin Notes:</span>
              <span>{item.notes}</span>
            </div>
          )}

          <div className="pt-4 border-t border-[#EADBCE] flex flex-col sm:flex-row items-center gap-3">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-[#25D366] hover:bg-[#20ba59] rounded-xl transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-3 text-sm font-semibold text-[#4E3A2F] hover:text-[#1A1310] hover:bg-[#F5EFEB] rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
