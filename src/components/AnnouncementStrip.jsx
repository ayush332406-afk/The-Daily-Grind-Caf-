import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CAFE_CONFIG } from '../config/cafeConfig.js';

export const AnnouncementStrip = () => {
  return (
    <div className="bg-[#1A1310] text-[#FAF8F5] text-[11px] sm:text-xs py-2 px-4 border-b border-[#382921]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C26343] shrink-0" />
          <span className="truncate">{CAFE_CONFIG.brand.announcement}</span>
        </div>
        <div className="flex items-center gap-4 shrink-0 text-[#D8C3B0]">
          <span className="hidden md:inline">Open today until 10:30 PM</span>
          <Link
            to="/order"
            className="inline-flex items-center gap-1 text-[#EADBCE] hover:text-[#C26343] font-medium transition-colors"
          >
            <span>Order Ahead</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};
