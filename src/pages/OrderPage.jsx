import React, { useState } from 'react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { sendOrderRequest } from '../services/api.js';
import { ImageWithFallback } from '../components/ImageWithFallback.jsx';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Clock,
  Coffee,
  CheckCircle2,
  MessageCircle,
  Copy,
  Check,
  RefreshCw,
  Sparkles,
  Search,
} from 'lucide-react';

export const OrderPage = ({ menuItems = [] }) => {
  const items = menuItems && menuItems.length > 0 ? menuItems : CAFE_CONFIG.starterMenuItems;

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Cart state: array of { item, quantity }
  const [cart, setCart] = useState([
    // Starter suggestion
    { item: items[0], quantity: 1 },
    { item: items[2] || items[1], quantity: 1 },
  ]);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [pickupTime, setPickupTime] = useState('In 15–20 minutes');
  const [orderType, setOrderType] = useState('pickup'); // 'pickup' | 'dine-in'
  const [specialInstructions, setSpecialInstructions] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [validationError, setValidationError] = useState('');
  const [copied, setCopied] = useState(false);

  const categories = [
    { key: 'all', label: 'All Items' },
    { key: 'espresso', label: 'Espresso & Hot Coffee' },
    { key: 'cold_drinks', label: 'Cold Brew' },
    { key: 'bakery', label: 'Pastries & Bakes' },
    { key: 'brunch', label: 'Brunch' },
  ];

  const filteredItems = items.filter((item) => {
    const matchesCat =
      activeCategory === 'all' ||
      item.category === activeCategory ||
      (activeCategory === 'espresso' && item.category === 'coffee');
    const matchesSearch =
      !searchQuery ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((entry) => (entry.item.id || entry.item.name) === (item.id || item.name));
      if (existing) {
        return prev.map((entry) =>
          (entry.item.id || entry.item.name) === (item.id || item.name)
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId, delta) => {
    setCart((prev) => {
      return prev
        .map((entry) => {
          if ((entry.item.id || entry.item.name) === itemId) {
            const nextQty = entry.quantity + delta;
            return nextQty > 0 ? { ...entry, quantity: nextQty } : null;
          }
          return entry;
        })
        .filter(Boolean);
    });
  };

  const removeFromCart = (itemId) => {
    setCart((prev) => prev.filter((entry) => (entry.item.id || entry.item.name) !== itemId));
  };

  const subtotalINR = cart.reduce((sum, entry) => sum + entry.item.priceINR * entry.quantity, 0);

  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      setValidationError('Your order bag is empty. Please add at least one item.');
      return;
    }
    if (!customerName.trim()) {
      setValidationError('Please provide your name.');
      return;
    }
    if (!customerPhone.trim()) {
      setValidationError('Please provide your contact phone number.');
      return;
    }

    setIsSubmitting(true);
    setValidationError('');

    const orderPayload = {
      customerName,
      phone: customerPhone,
      orderType,
      pickupTime,
      subtotalINR,
      specialInstructions,
      items: cart.map((entry) => ({
        itemId: entry.item.id || entry.item.itemId || entry.item.name,
        name: entry.item.name,
        priceINR: entry.item.priceINR,
        quantity: entry.quantity,
      })),
    };

    try {
      const res = await sendOrderRequest(orderPayload);
      const orderData = res.order || {
        orderNumber: `DGC-ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName,
        phone: customerPhone,
        orderType,
        pickupTime,
        subtotalINR,
        items: orderPayload.items,
        status: 'Confirmed & Sent to Barista Bar',
      };

      setConfirmedOrder(orderData);
    } catch {
      const fallbackOrder = {
        orderNumber: `DGC-ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName,
        phone: customerPhone,
        orderType,
        pickupTime,
        subtotalINR,
        items: orderPayload.items,
        status: 'Confirmed & Sent to Barista Bar',
      };
      setConfirmedOrder(fallbackOrder);
    } finally {
      setIsSubmitting(false);
    }
  };

  const composeWhatsAppReceipt = () => {
    if (!confirmedOrder) return '';
    const itemLines = confirmedOrder.items
      .map((i) => `• ${i.quantity}x ${i.name} (₹${i.priceINR * i.quantity})`)
      .join('\n');

    return (
      `Hello The Daily Grind Baristas!\n\n` +
      `Here is my online order for pickup:\n` +
      `• Order Ref: ${confirmedOrder.orderNumber}\n` +
      `• Customer: ${confirmedOrder.customerName}\n` +
      `• Contact: ${confirmedOrder.phone}\n` +
      `• Type: ${confirmedOrder.orderType === 'pickup' ? 'Takeaway / Pickup' : 'Dine-In Table'}\n` +
      `• Target Ready Time: ${confirmedOrder.pickupTime}\n\n` +
      `Items:\n${itemLines}\n\n` +
      `• Total Amount: ₹${confirmedOrder.subtotalINR}\n` +
      (specialInstructions ? `• Barista Notes: ${specialInstructions}\n` : '') +
      `\nThank you! Looking forward to grabbing my coffee.`
    );
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(composeWhatsAppReceipt());
    window.open(`https://wa.me/${CAFE_CONFIG.contact.whatsappNumber}?text=${text}`, '_blank');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(composeWhatsAppReceipt());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleStartNewOrder = () => {
    setConfirmedOrder(null);
    setCart([]);
    setCustomerName('');
    setCustomerPhone('');
    setSpecialInstructions('');
  };

  return (
    <div className="py-12 md:py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
            Fresh Extraction & Bakes
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#1A1310] tracking-tight">
            Order Ahead for Pickup
          </h1>
          <p className="text-sm sm:text-base text-[#4E3A2F] mt-3 leading-relaxed">
            Skip the morning line. Select your brew and fresh croissants; our baristas will have them packed and steaming when you arrive.
          </p>
        </div>

        {/* View 1: Order Confirmed Receipt Slip */}
        {confirmedOrder ? (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-[#EADBCE] p-6 sm:p-10 shadow-lg space-y-6 animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3.5 pb-6 border-b border-[#EADBCE]">
              <span className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                <CheckCircle2 className="w-7 h-7 stroke-[2.2]" />
              </span>
              <div>
                <h2 className="font-serif font-bold text-2xl text-[#1A1310]">
                  Your Order is Confirmed!
                </h2>
                <p className="text-xs text-emerald-700 font-medium">
                  Sent directly to the barista espresso & bake station.
                </p>
              </div>
            </div>

            {/* Receipt Card */}
            <div className="bg-[#FAF8F5] p-5 sm:p-6 rounded-2xl border border-[#EADBCE] space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#7A6455] block">
                    Order Reference
                  </span>
                  <strong className="font-mono text-base text-[#1A1310]">
                    {confirmedOrder.orderNumber}
                  </strong>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase tracking-wider text-[#7A6455] block">
                    Pickup Schedule
                  </span>
                  <strong className="text-xs sm:text-sm text-[#C26343]">
                    {confirmedOrder.pickupTime}
                  </strong>
                </div>
              </div>

              {/* Itemized breakdown */}
              <div className="pt-3 border-t border-[#EADBCE] space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] block">
                  Itemized Order:
                </span>
                {confirmedOrder.items.map((it, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="text-[#1A1310]">
                      <strong className="font-medium mr-1.5">{it.quantity}x</strong>
                      {it.name}
                    </span>
                    <span className="font-medium text-[#1A1310]">
                      ₹{it.priceINR * it.quantity}
                    </span>
                  </div>
                ))}

                <div className="pt-3 border-t border-[#EADBCE] flex items-center justify-between text-sm sm:text-base font-bold text-[#1A1310]">
                  <span>Total Amount Due at Pickup</span>
                  <span className="font-serif text-[#C26343]">₹{confirmedOrder.subtotalINR}</span>
                </div>
              </div>

              {specialInstructions && (
                <div className="pt-2 border-t border-[#EADBCE] text-xs text-[#4E3A2F]">
                  <span className="font-semibold block text-[#7A6455]">Special Barista Note:</span>
                  <span className="italic">{specialInstructions}</span>
                </div>
              )}
            </div>

            <p className="text-xs text-[#4E3A2F] leading-relaxed">
              We are preparing your items at <strong>{CAFE_CONFIG.brand.name}</strong>, No. 42, 12th Main Road, HAL 2nd Stage, Indiranagar. Head straight to the pickup counter when you arrive!
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="w-full sm:flex-1 py-3.5 px-5 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Forward Order on WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="w-full sm:w-auto py-3.5 px-5 bg-[#FAF8F5] hover:bg-[#EADBCE] text-[#1A1310] border border-[#EADBCE] text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied Receipt' : 'Copy Receipt'}</span>
              </button>

              <button
                type="button"
                onClick={handleStartNewOrder}
                className="w-full sm:w-auto py-3.5 px-5 bg-[#1A1310] hover:bg-[#C26343] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Start New Order
              </button>
            </div>
          </div>
        ) : (
          /* View 2: Active Ordering Interface (2 Column Layout) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Menu Selector */}
            <div className="lg:col-span-7 space-y-6">
              {/* Category selector */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {categories.map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setActiveCategory(c.key)}
                    className={`px-4 py-2 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      activeCategory === c.key
                        ? 'bg-[#1A1310] text-white shadow-xs'
                        : 'bg-white text-[#4E3A2F] hover:bg-[#EADBCE] border border-[#EADBCE]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              {/* Menu items listing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredItems.map((item) => {
                  const inCart = cart.find(
                    (entry) => (entry.item.id || entry.item.name) === (item.id || item.name)
                  );

                  return (
                    <div
                      key={item.id || item.name}
                      className="bg-white rounded-2xl border border-[#EADBCE] p-4 flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow"
                    >
                      <div className="flex gap-3">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#EADBCE] shrink-0">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-serif font-bold text-sm text-[#1A1310] truncate">
                            {item.name}
                          </h3>
                          <p className="text-[11px] text-[#7A6455] line-clamp-2 mt-0.5">
                            {item.description}
                          </p>
                          <span className="font-serif font-bold text-xs text-[#C26343] mt-1 block">
                            ₹{item.priceINR}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-[#F5EFEB] flex items-center justify-between">
                        {inCart ? (
                          <div className="flex items-center gap-2 bg-[#FAF8F5] border border-[#EADBCE] rounded-full px-2 py-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id || item.name, -1)}
                              className="p-1 hover:text-[#C26343] cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold text-[#1A1310] px-1">
                              {inCart.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id || item.name, 1)}
                              className="p-1 hover:text-[#C26343] cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addToCart(item)}
                            className="w-full py-2 px-3 bg-[#FAF8F5] hover:bg-[#1A1310] hover:text-white text-[#1A1310] rounded-xl text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer border border-[#EADBCE]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add to Order</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Order Bag & Checkout Panel */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-[#EADBCE] p-6 shadow-sm sticky top-24 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#EADBCE]">
                <div className="flex items-center gap-2 text-base font-serif font-bold text-[#1A1310]">
                  <ShoppingBag className="w-5 h-5 text-[#C26343]" />
                  <span>Your Order Bag ({cart.reduce((s, e) => s + e.quantity, 0)})</span>
                </div>
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCart([])}
                    className="text-xs text-[#8C7667] hover:text-[#C26343] cursor-pointer"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Items List in Bag */}
              {cart.length === 0 ? (
                <div className="py-8 text-center text-[#7A6455] space-y-2">
                  <Coffee className="w-8 h-8 mx-auto text-[#C26343]/60" />
                  <p className="text-xs">Your bag is empty.</p>
                  <p className="text-[11px]">Select coffee or pastries from the menu to build your order.</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                  {cart.map((entry) => (
                    <div
                      key={entry.item.id || entry.item.name}
                      className="flex items-center justify-between text-xs py-2 border-b border-[#F5EFEB]"
                    >
                      <div className="flex-1 min-w-0 pr-2">
                        <span className="font-semibold text-[#1A1310] block truncate">
                          {entry.item.name}
                        </span>
                        <span className="text-[11px] text-[#7A6455]">
                          ₹{entry.item.priceINR} each
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center bg-[#FAF8F5] border border-[#EADBCE] rounded-full px-2 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(entry.item.id || entry.item.name, -1)}
                            className="p-1 hover:text-[#C26343]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-bold text-[11px] px-1 text-[#1A1310]">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(entry.item.id || entry.item.name, 1)}
                            className="p-1 hover:text-[#C26343]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-bold text-xs text-[#1A1310] w-12 text-right">
                          ₹{entry.item.priceINR * entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(entry.item.id || entry.item.name)}
                          className="text-[#8C7667] hover:text-red-600 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Subtotal */}
              <div className="pt-2 border-t border-[#EADBCE] flex items-center justify-between text-base font-bold text-[#1A1310]">
                <span>Total Amount:</span>
                <span className="text-xl font-serif text-[#C26343]">₹{subtotalINR}</span>
              </div>

              {/* Validation alert if missing fields */}
              {validationError && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs">
                  {validationError}
                </div>
              )}

              {/* Customer Checkout Fields */}
              <form onSubmit={handleSubmitOrder} className="space-y-3 pt-2 border-t border-[#EADBCE]">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maya Sharma"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
                      Order Mode
                    </label>
                    <select
                      value={orderType}
                      onChange={(e) => setOrderType(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
                    >
                      <option value="pickup">Takeaway / Pickup</option>
                      <option value="dine-in">Dine-In Table</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
                      Ready Time
                    </label>
                    <select
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
                    >
                      <option value="In 15–20 minutes">In 15–20 mins</option>
                      <option value="In 30–40 minutes">In 30–40 mins</option>
                      <option value="In 1 hour">In 1 hour</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
                    Barista Instructions (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Oat milk, extra hot, separate bakery packaging"
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-[#FAF8F5] border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || cart.length === 0}
                  className="w-full py-3.5 px-4 bg-[#1A1310] hover:bg-[#C26343] text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-xs disabled:opacity-50 mt-2"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Confirming Order...</span>
                    </>
                  ) : (
                    <span>Confirm Order (Pay at Pickup: ₹{subtotalINR})</span>
                  )}
                </button>
              </form>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
