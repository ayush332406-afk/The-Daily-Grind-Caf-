import React, { useState } from 'react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { ContactForm } from '../components/ContactForm.jsx';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
  ChevronDown,
  Sparkles,
  Car,
  Wifi,
  HeartHandshake,
} from 'lucide-react';

export const ContactPage = ({ onOpenReservation }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const faqs = [
    {
      q: 'Do you offer plant-based oat or almond milk?',
      a: 'Yes, absolutely. We steam barista-grade organic oat milk and house-pressed almond milk daily for any espresso or specialty coffee for an additional ₹40.',
    },
    {
      q: 'Is high-speed Wi-Fi available for remote work?',
      a: 'We provide complimentary high-speed fiber Wi-Fi throughout the café on weekdays between 07:30 AM and 06:00 PM. On weekends, we encourage slow conversation and offline reading, though Wi-Fi remains available upon request.',
    },
    {
      q: 'Are pets allowed in the café?',
      a: 'Yes! Our shaded verandah and outdoor garden tables are pet-friendly. Fresh water bowls are always available on request from our baristas.',
    },
    {
      q: 'Can I purchase roasted whole beans for home brewing?',
      a: 'Yes. We stock fresh 250g and 1kg bags of all our single-estate lots roasted weekly. Our team will happily grind your bag for your specific brewer (French Press, AeroPress, V60, or Moka Pot) on the spot at no extra charge.',
    },
    {
      q: 'Do you host private cuppings, coffee workshops, or group events?',
      a: 'We host weekend sensory cupping sessions twice a month and can reserve our communal roastery table for private team workshops or celebrations. Send us a message below to arrange a date.',
    },
  ];

  return (
    <div className="py-12 md:py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
            Find Us in Bengaluru
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-[#1A1310] tracking-tight">
            Visit Us & Connect
          </h1>
          <p className="text-sm sm:text-base text-[#4E3A2F] mt-4 leading-relaxed">
            Located on the tree-lined 12th Main Road of HAL 2nd Stage, Indiranagar. Stop by for your morning espresso, drop in for slow weekend brunch, or send our team an inquiry.
          </p>
        </div>

        {/* Top 3 Quick Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white p-6 rounded-3xl border border-[#EADBCE] shadow-xs space-y-3">
            <span className="w-10 h-10 rounded-full bg-[#EADBCE] flex items-center justify-center text-[#C26343]">
              <MapPin className="w-5 h-5" />
            </span>
            <h3 className="font-serif font-bold text-lg text-[#1A1310]">Location</h3>
            <p className="text-xs sm:text-sm text-[#4E3A2F] leading-relaxed">
              {CAFE_CONFIG.contact.address.line1}<br />
              {CAFE_CONFIG.contact.address.line2}<br />
              {CAFE_CONFIG.contact.address.city}, {CAFE_CONFIG.contact.address.state} {CAFE_CONFIG.contact.address.pincode}
            </p>
            <a
              href={CAFE_CONFIG.contact.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C26343] hover:text-[#A85033] pt-1"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#EADBCE] shadow-xs space-y-3">
            <span className="w-10 h-10 rounded-full bg-[#EADBCE] flex items-center justify-center text-[#C26343]">
              <Clock className="w-5 h-5" />
            </span>
            <h3 className="font-serif font-bold text-lg text-[#1A1310]">Hours</h3>
            <div className="text-xs sm:text-sm text-[#4E3A2F] space-y-1">
              <p><strong>Monday – Friday:</strong> 07:30 AM – 10:30 PM</p>
              <p><strong>Saturday – Sunday:</strong> 08:00 AM – 11:00 PM</p>
              <p className="text-[11px] text-[#7A6455] pt-1">
                Batch brew and pour-overs pouring all day.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-[#EADBCE] shadow-xs space-y-3">
            <span className="w-10 h-10 rounded-full bg-[#EADBCE] flex items-center justify-center text-[#C26343]">
              <Phone className="w-5 h-5" />
            </span>
            <h3 className="font-serif font-bold text-lg text-[#1A1310]">Contact & Chat</h3>
            <div className="text-xs sm:text-sm text-[#4E3A2F] space-y-1.5">
              <p>Phone: <strong>{CAFE_CONFIG.contact.phone}</strong></p>
              <p>Email: <strong>{CAFE_CONFIG.contact.email}</strong></p>
              <a
                href={`https://wa.me/${CAFE_CONFIG.contact.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#25D366] hover:underline pt-1"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp: {CAFE_CONFIG.contact.whatsappDisplayNumber}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2-Column: Left Side Message Form, Right Side FAQs & Amenities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left: Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Right: Amenities & FAQ Accordion */}
          <div className="lg:col-span-5 space-y-8">
            {/* Amenities Bar */}
            <div className="bg-white p-6 rounded-3xl border border-[#EADBCE] shadow-xs space-y-4">
              <h3 className="font-serif font-bold text-lg text-[#1A1310]">
                Café Amenities & Highlights
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs text-[#4E3A2F]">
                <div className="flex items-center gap-2">
                  <Wifi className="w-4 h-4 text-[#C26343]" />
                  <span>High-Speed Wi-Fi</span>
                </div>
                <div className="flex items-center gap-2">
                  <Car className="w-4 h-4 text-[#C26343]" />
                  <span>Street Valet Parking</span>
                </div>
                <div className="flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-[#C26343]" />
                  <span>Pet-Friendly Verandah</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#C26343]" />
                  <span>Direct Farm Sourcing</span>
                </div>
              </div>
            </div>

            {/* Frequently Asked Questions */}
            <div className="bg-white p-6 rounded-3xl border border-[#EADBCE] shadow-xs space-y-4">
              <h3 className="font-serif font-bold text-lg text-[#1A1310]">
                Frequently Asked Questions
              </h3>
              <div className="space-y-3">
                {faqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={index}
                      className="border border-[#EADBCE] rounded-2xl overflow-hidden transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        className="w-full p-4 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-semibold text-[#1A1310] hover:text-[#C26343] transition-colors cursor-pointer"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#8C7667] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#C26343]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-xs text-[#4E3A2F] leading-relaxed border-t border-[#F5EFEB] pt-3">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
