import React, { useState } from 'react';
import { Coffee, Snowflake, Cake, Sparkles, MessageCircle, Search, RefreshCw, AlertCircle, Database } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { ImageWithFallback } from './ImageWithFallback.jsx';

export const MenuSection = ({
  items = [],
  loading = false,
  error = null,
  isLiveDb = false,
  onRefreshMenu,
  onSelectItem,
}) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { key: 'all', label: 'Complete Menu', icon: <Sparkles className="w-4 h-4" /> },
    { key: 'coffee', label: 'Espresso & Coffee', icon: <Coffee className="w-4 h-4" /> },
    { key: 'cold_drinks', label: 'Cold Drinks', icon: <Snowflake className="w-4 h-4" /> },
    { key: 'bakery', label: 'Bakery & Desserts', icon: <Cake className="w-4 h-4" /> },
  ];

  const filteredItems = items.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.notes && item.notes.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getWhatsAppLinkForItem = (item) => {
    const text = encodeURIComponent(
      `Hello! I saw "${item.name}" (₹${item.priceINR}) on The Daily Grind Café menu. Is this currently available for order/takeaway today?`
    );
    return `https://wa.me/${CAFE_CONFIG.contact.whatsappNumber}?text=${text}`;
  };

  return (
    <section id="menu" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
            The Daily Offering
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1A1310] tracking-tight">
            Our Menu & Roastery
          </h2>
          <p className="text-base text-[#4E3A2F] mt-3 leading-relaxed">
            Every bean is traceable to individual coffee estates in the Western Ghats. Roasted light-to-medium in small batches to preserve terroir, fruitiness, and natural sweetness.
          </p>

          {/* Database Source Indicator */}
          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs border border-[#EADBCE] bg-[#FAF8F5]">
            <Database className={`w-3.5 h-3.5 ${isLiveDb ? 'text-emerald-600' : 'text-amber-600'}`} />
            <span className="text-[#4E3A2F]">
              Data Source:{' '}
              <strong className={isLiveDb ? 'text-emerald-700' : 'text-amber-700'}>
                {isLiveDb ? 'MongoDB Atlas (Live API)' : 'Local Starter Cache (API Offline)'}
              </strong>
            </span>
            {onRefreshMenu && (
              <button
                type="button"
                onClick={onRefreshMenu}
                disabled={loading}
                title="Refresh menu from backend API"
                className="ml-1 text-[#C26343] hover:text-[#A85033] cursor-pointer"
              >
                <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
              </button>
            )}
          </div>
        </div>

        {/* Backend Error Alert if API call failed */}
        {error && (
          <div className="mb-8 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3 text-xs sm:text-sm">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold">Backend API Notice: {error}</p>
              <p className="mt-1 text-amber-800 text-xs">
                To connect to live MongoDB: configure <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">MONGODB_URI</code> in <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">.env</code> and run <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">npm run seed</code>. Showing starter menu cache.
              </p>
            </div>
          </div>
        )}

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-[#EADBCE]">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F5EFEB] rounded-xl border border-[#EADBCE] w-full md:w-auto">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#261C17] text-white shadow-xs'
                      : 'text-[#4E3A2F] hover:text-[#1A1310] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {cat.icon}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search coffee or bakes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-[#FAF8F5] border border-[#EADBCE] rounded-xl text-[#1A1310] placeholder-[#8C7667] focus:border-[#C26343] focus:bg-white focus:outline-none transition-colors"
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

        </div>

        {/* Loading Spinner */}
        {loading ? (
          <div className="text-center py-20">
            <RefreshCw className="w-8 h-8 text-[#C26343] animate-spin mx-auto mb-3" />
            <p className="text-sm font-medium text-[#4E3A2F]">Loading fresh roastery menu from MongoDB...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#F5EFEB]/50 rounded-2xl border border-dashed border-[#EADBCE]">
            <Coffee className="w-10 h-10 text-[#8C7667] mx-auto mb-3 opacity-60" />
            <p className="text-base font-serif font-bold text-[#1A1310]">No menu items found</p>
            <p className="text-xs text-[#7A6455] mt-1">Try clearing your search query or selecting a different category.</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-[#C26343] bg-white border border-[#EADBCE] rounded-lg hover:bg-[#FAF8F5] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.itemId || item._id || item.id}
                className="bg-[#FAF8F5] rounded-2xl p-5 border border-[#EADBCE] shadow-2xs hover:shadow-sm hover:border-[#C26343]/40 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Image + Badges */}
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-4 bg-[#EADBCE]">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 ease-out"
                    />
                    {item.badge && (
                      <span className="absolute top-2.5 left-2.5 bg-[#FAF8F5]/90 backdrop-blur-xs text-[#261C17] border border-[#EADBCE] text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded-md">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Header Row: Title and Price */}
                  <div className="flex items-start justify-between gap-3 mb-1.5">
                    <h3
                      onClick={() => onSelectItem && onSelectItem(item)}
                      className="text-base font-serif font-bold text-[#1A1310] group-hover:text-[#C26343] transition-colors cursor-pointer"
                    >
                      {item.name}
                    </h3>
                    <span className="text-base font-bold text-[#1A1310] font-mono tabular-nums shrink-0">
                      ₹{item.priceINR}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#4E3A2F] leading-relaxed">
                    {item.description}
                  </p>

                  {/* Tasting notes */}
                  {item.notes && (
                    <div className="mt-3 text-xs text-[#7A6455] italic flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-[#C26343]"></span>
                      <span>{item.notes}</span>
                    </div>
                  )}
                </div>

                {/* Footer action row */}
                <div className="mt-5 pt-3 border-t border-[#EADBCE] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectItem && onSelectItem(item)}
                    className="text-xs text-[#8C7667] hover:text-[#C26343] transition-colors cursor-pointer"
                  >
                    View Details & Notes
                  </button>

                  <a
                    href={getWhatsAppLinkForItem(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1A1310] hover:text-[#C26343] hover:bg-[#F5EFEB] rounded-lg transition-colors"
                    title="Enquire on WhatsApp about availability"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                    <span>Enquire</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* WhatsApp Custom Order Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#F5EFEB] border border-[#EADBCE] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-serif font-bold text-[#1A1310]">
              Planning a Team Breakfast or Custom Pastry Order?
            </h4>
            <p className="text-xs sm:text-sm text-[#4E3A2F]">
              Chat directly with our roaster and head baker on WhatsApp for pre-orders, bean bag grinding, or custom sourdough batches.
            </p>
          </div>

          <a
            href={`https://wa.me/${CAFE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
              CAFE_CONFIG.contact.whatsappDefaultMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-sm font-semibold rounded-full transition-colors shrink-0 shadow-xs"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
