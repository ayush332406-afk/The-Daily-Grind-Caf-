import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { ImageWithFallback } from '../components/ImageWithFallback.jsx';
import {
  Coffee,
  Search,
  Sparkles,
  ShoppingBag,
  MessageCircle,
  Eye,
  Filter,
  CheckCircle2,
} from 'lucide-react';

export const MenuPage = ({ menuItems = [], onSelectItem, onQuickAddToOrder }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDietary, setSelectedDietary] = useState('all'); // 'all' | 'single-origin' | 'pastry'

  const categories = CAFE_CONFIG.categories || [
    { key: 'all', label: 'All Items' },
    { key: 'espresso', label: 'Espresso & Hot Coffee' },
    { key: 'cold_drinks', label: 'Cold Brew & Refreshers' },
    { key: 'tea', label: 'Botanicals & Tea' },
    { key: 'brunch', label: 'Breakfast & Brunch' },
    { key: 'bakery', label: 'Bakery & Pastries' },
    { key: 'desserts', label: 'Desserts & Sweets' },
    { key: 'retail', label: 'Beans & Retail' },
  ];

  const items = menuItems && menuItems.length > 0 ? menuItems : CAFE_CONFIG.starterMenuItems;

  const filteredItems = items.filter((item) => {
    const matchesCategory =
      activeCategory === 'all' ||
      item.category === activeCategory ||
      (activeCategory === 'espresso' && item.category === 'coffee');

    const matchesSearch =
      !searchQuery ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.notes && item.notes.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesDietary =
      selectedDietary === 'all' ||
      (selectedDietary === 'single-origin' &&
        (item.badge?.toLowerCase().includes('origin') || item.notes?.toLowerCase().includes('estate'))) ||
      (selectedDietary === 'pastry' &&
        (item.category === 'bakery' || item.category === 'desserts'));

    return matchesCategory && matchesSearch && matchesDietary;
  });

  return (
    <div className="py-12 md:py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
            Single-Origin Roastery & Bakery
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-[#1A1310] tracking-tight">
            Our Complete Menu
          </h1>
          <p className="text-sm sm:text-base text-[#4E3A2F] mt-4 leading-relaxed">
            Every coffee bean is traceable to family-owned estates in Chikmagalur and Coorg. All sourdough breads, croissants, and brioches are laminated and baked fresh before sunrise.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EADBCE]/50 border border-[#EADBCE] text-xs text-[#4E3A2F]">
            <Sparkles className="w-3.5 h-3.5 text-[#C26343]" />
            <span>All coffee offerings available with farm fresh organic milk or creamy oat milk (+₹40)</span>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-[#EADBCE] shadow-xs mb-10 space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search single origins, pour-overs, croissants..."
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-[#FAF8F5] border border-[#EADBCE] rounded-2xl text-[#1A1310] focus:border-[#C26343] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#8C7667] hover:text-[#1A1310]"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick Dietary / Attribute Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 text-xs text-[#4E3A2F]">
              <span className="font-semibold text-[#1A1310] whitespace-nowrap">Highlight:</span>
              <button
                type="button"
                onClick={() => setSelectedDietary('all')}
                className={`px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                  selectedDietary === 'all'
                    ? 'bg-[#1A1310] text-white font-medium'
                    : 'bg-[#FAF8F5] text-[#4E3A2F] hover:bg-[#EADBCE]'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setSelectedDietary('single-origin')}
                className={`px-3 py-1.5 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  selectedDietary === 'single-origin'
                    ? 'bg-[#1A1310] text-white font-medium'
                    : 'bg-[#FAF8F5] text-[#4E3A2F] hover:bg-[#EADBCE]'
                }`}
              >
                Single-Origin Lots
              </button>
              <button
                type="button"
                onClick={() => setSelectedDietary('pastry')}
                className={`px-3 py-1.5 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  selectedDietary === 'pastry'
                    ? 'bg-[#1A1310] text-white font-medium'
                    : 'bg-[#FAF8F5] text-[#4E3A2F] hover:bg-[#EADBCE]'
                }`}
              >
                Fresh Bakes Only
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-[#F5EFEB] pb-1 scrollbar-none">
            {categories.map((cat) => {
              const count = items.filter(
                (i) => cat.key === 'all' || i.category === cat.key || (cat.key === 'espresso' && i.category === 'coffee')
              ).length;

              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    activeCategory === cat.key
                      ? 'bg-[#C26343] text-white shadow-xs'
                      : 'bg-[#FAF8F5] text-[#4E3A2F] hover:bg-[#EADBCE]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`ml-1.5 text-[10px] ${activeCategory === cat.key ? 'text-white/80' : 'text-[#8C7667]'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs text-[#7A6455] mb-6 px-1">
          <span>Showing <strong>{filteredItems.length}</strong> café items</span>
          <Link
            to="/order"
            className="inline-flex items-center gap-1.5 text-[#C26343] hover:text-[#A85033] font-semibold"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Ready to order? Jump to Order Ahead &rarr;</span>
          </Link>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-12 text-center max-w-lg mx-auto">
            <Coffee className="w-8 h-8 text-[#C26343] mx-auto mb-3" />
            <h3 className="font-serif font-bold text-lg text-[#1A1310]">No menu items found</h3>
            <p className="text-xs text-[#7A6455] mt-1">
              Try adjusting your search query or selecting a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setSelectedDietary('all');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#1A1310] rounded-full hover:bg-[#C26343] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id || item.itemId || item.name}
                className="bg-white rounded-3xl border border-[#EADBCE] overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col group"
              >
                {/* Photo with Badge */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#EADBCE]/50">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {item.badge && (
                    <span className="absolute top-3 left-3 bg-[#1A1310]/90 backdrop-blur-xs text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-xs text-[#1A1310] font-serif font-bold text-sm px-3 py-1 rounded-full shadow-xs">
                    ₹{item.priceINR}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif font-bold text-lg text-[#1A1310] group-hover:text-[#C26343] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4E3A2F] mt-1.5 leading-relaxed">
                      {item.description}
                    </p>

                    {item.notes && (
                      <div className="mt-3 pt-3 border-t border-[#F5EFEB]">
                        <span className="text-[11px] text-[#7A6455] italic block">
                          {item.notes}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="pt-2 flex items-center justify-between gap-3 border-t border-[#F5EFEB]">
                    <button
                      type="button"
                      onClick={() => onSelectItem && onSelectItem(item)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4E3A2F] hover:text-[#C26343] transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>

                    <Link
                      to="/order"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#FAF8F5] hover:bg-[#C26343] text-[#1A1310] hover:text-white border border-[#EADBCE] hover:border-[#C26343] rounded-full text-xs font-semibold transition-colors shadow-2xs"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Order Ahead</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* WhatsApp & Roastery Note Bar */}
        <div className="mt-16 p-8 rounded-3xl bg-[#EADBCE]/40 border border-[#EADBCE] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif font-bold text-lg text-[#1A1310]">
              Custom Brew Ratios or Whole Bean Grinding?
            </h4>
            <p className="text-xs sm:text-sm text-[#4E3A2F]">
              Our roasters can grind your beans for French Press, AeroPress, Moka Pot, or V60 on demand.
            </p>
          </div>

          <a
            href={`https://wa.me/${CAFE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
              'Hello! I would like to ask the barista about bean recommendations and brew grinds.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shrink-0 shadow-xs"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat with Barista</span>
          </a>
        </div>
      </div>
    </div>
  );
};
