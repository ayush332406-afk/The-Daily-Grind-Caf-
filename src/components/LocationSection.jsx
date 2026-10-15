import React from 'react';
import { MapPin, Clock, Phone, Mail, MessageCircle, ExternalLink, Navigation, Compass } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { ContactForm } from './ContactForm.jsx';

export const LocationSection = ({ onOpenReservation }) => {
  const { address, phone, email, whatsappNumber, whatsappDisplayNumber, googleMapsUrl } = CAFE_CONFIG.contact;
  const { hours } = CAFE_CONFIG;

  return (
    <section id="contact" className="py-16 md:py-24 border-t border-[#EADBCE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div id="location" className="max-w-2xl mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
            Visit & Connect
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#1A1310] tracking-tight">
            Find Our Café & Say Hello
          </h2>
          <p className="text-[#4E3A2F] text-base mt-2">
            Tucked under rain trees on 12th Main Road, Indiranagar. Stop by for your dawn espresso or linger till dusk with pour-over brews.
          </p>
        </div>

        {/* 2-Column Split: Info & Interactive Forms/Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Address, Hours, and Direct Contact */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Address Card */}
            <div className="bg-[#FAF8F5] p-6 sm:p-7 rounded-2xl border border-[#EADBCE] shadow-xs">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#F5EFEB] flex items-center justify-center text-[#C26343] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-wider text-[#8C7667] font-semibold block">
                    Our Location (Sample Place)
                  </span>
                  <h3 className="text-lg font-serif font-bold text-[#1A1310]">
                    {CAFE_CONFIG.brand.name}
                  </h3>
                  <p className="text-sm text-[#4E3A2F] leading-relaxed">
                    {address.line1}, {address.line2}<br />
                    {address.landmark}<br />
                    {address.city}, {address.state} – {address.pincode}, {address.country}
                  </p>
                  
                  <div className="pt-3">
                    <a
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#C26343] hover:text-[#A85033] transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="bg-[#FAF8F5] p-6 sm:p-7 rounded-2xl border border-[#EADBCE] shadow-xs">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#F5EFEB] flex items-center justify-center text-[#C26343] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex-1 space-y-2">
                  <span className="text-xs uppercase tracking-wider text-[#8C7667] font-semibold block">
                    Brewing & Service Hours
                  </span>
                  
                  <div className="space-y-1.5 text-xs sm:text-sm text-[#261C17]">
                    <div className="flex justify-between py-1 border-b border-[#EADBCE]/50">
                      <span className="text-[#4E3A2F]">Monday – Friday</span>
                      <span className="font-semibold font-mono">07:30 AM – 10:30 PM</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#EADBCE]/50">
                      <span className="text-[#4E3A2F]">Saturday & Sunday</span>
                      <span className="font-semibold font-mono">08:00 AM – 11:00 PM</span>
                    </div>
                    <div className="flex justify-between py-1 text-[#8C7667]">
                      <span>Manual Brew Bar</span>
                      <span>Until 09:00 PM Daily</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-[#8C7667] pt-1 italic">
                    {hours.holidaysNotice}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact & Enquiry CTAs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                  CAFE_CONFIG.contact.whatsappDefaultMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {whatsappDisplayNumber}</span>
              </a>

              <button
                type="button"
                onClick={onOpenReservation}
                className="flex items-center justify-center gap-2 p-3.5 rounded-xl bg-[#261C17] hover:bg-[#C26343] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-xs"
              >
                <span>Reserve a Table</span>
              </button>
            </div>

            <div className="flex items-center gap-6 text-xs text-[#7A6455] pt-1">
              <a href={`tel:${phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[#C26343] flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" />
                <span>{phone}</span>
              </a>
              <span aria-hidden="true">·</span>
              <a href={`mailto:${email}`} className="hover:text-[#C26343] flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                <span>{email}</span>
              </a>
            </div>

            {/* Directions Guide Card */}
            <div className="p-5 rounded-2xl bg-[#F5EFEB] border border-[#EADBCE] space-y-2 text-xs text-[#4E3A2F]">
              <div className="flex items-center gap-2 font-semibold text-[#1A1310]">
                <Compass className="w-4 h-4 text-[#C26343]" />
                <span>Landmark Guide</span>
              </div>
              <p>3 min walk from Indiranagar Metro Station (Purple Line). Opposite The Heritage Bookshop & Gallery.</p>
            </div>

          </div>

          {/* Right Column: Direct MongoDB Contact Form */}
          <div className="lg:col-span-6">
            <ContactForm />
          </div>

        </div>

      </div>
    </section>
  );
};
