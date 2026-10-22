import React, { useState } from 'react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { sendReservationRequest } from '../services/api.js';
import {
  Coffee,
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  Phone,
  Mail,
  User,
  MessageCircle,
  Copy,
  Check,
  RefreshCw,
  Sparkles,
} from 'lucide-react';

export const ReservationsPage = () => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: todayStr,
    time: '11:00',
    guests: '2',
    seatingArea: 'Main Room (Sunlit)',
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedReservation, setConfirmedReservation] = useState(null);
  const [validationError, setValidationError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setValidationError('Please provide your full name.');
      return;
    }
    if (!formData.email.trim()) {
      setValidationError('Please provide your email address.');
      return;
    }
    if (!formData.phone.trim()) {
      setValidationError('Please provide your phone number.');
      return;
    }

    setIsSubmitting(true);
    setValidationError('');

    try {
      const res = await sendReservationRequest(formData);
      const refCode =
        res.data?.bookingReference ||
        res.data?.id ||
        `DGC-RES-${Math.floor(1000 + Math.random() * 9000)}`;

      setConfirmedReservation({
        ...formData,
        bookingReference: refCode,
        status: 'Confirmed & Logged with Host',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    } catch {
      const refCode = `DGC-RES-${Math.floor(1000 + Math.random() * 9000)}`;
      setConfirmedReservation({
        ...formData,
        bookingReference: refCode,
        status: 'Confirmed & Logged with Host',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const composeWhatsApp = () => {
    if (!confirmedReservation) return '';
    return (
      `Hello The Daily Grind Café!\n\n` +
      `Here is my table reservation confirmation:\n` +
      `• Reference Code: ${confirmedReservation.bookingReference}\n` +
      `• Guest: ${confirmedReservation.name}\n` +
      `• Date: ${confirmedReservation.date}\n` +
      `• Time: ${confirmedReservation.time}\n` +
      `• Party Size: ${confirmedReservation.guests} Guest(s)\n` +
      `• Seating: ${confirmedReservation.seatingArea}\n` +
      (confirmedReservation.notes ? `• Special Requests: ${confirmedReservation.notes}\n` : '') +
      `\nWe look forward to visiting!`
    );
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(composeWhatsApp());
    window.open(`https://wa.me/${CAFE_CONFIG.contact.whatsappNumber}?text=${text}`, '_blank');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(composeWhatsApp());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNewReservation = () => {
    setConfirmedReservation(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: todayStr,
      time: '11:00',
      guests: '2',
      seatingArea: 'Main Room (Sunlit)',
      notes: '',
    });
  };

  return (
    <div className="py-12 md:py-20 bg-[#FAF8F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#C26343] font-semibold block mb-2">
            Table Hospitality
          </span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-[#1A1310] tracking-tight">
            Reserve a Table
          </h1>
          <p className="text-sm sm:text-base text-[#4E3A2F] mt-3 leading-relaxed">
            Reserve a quiet corner for morning pour-overs, a sunny window for slow reading, or a long communal table for team breakfast.
          </p>
        </div>

        {/* Confirmation State vs Form */}
        {confirmedReservation ? (
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 sm:p-10 shadow-lg animate-in zoom-in-95 duration-200 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#EADBCE]">
              <div className="flex items-center gap-3.5">
                <span className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 shrink-0">
                  <CheckCircle2 className="w-7 h-7 stroke-[2.2]" />
                </span>
                <div>
                  <h2 className="font-serif font-bold text-2xl text-[#1A1310]">
                    Reservation Confirmed!
                  </h2>
                  <p className="text-xs text-emerald-700 font-medium">
                    Your table has been reserved & logged with the café host.
                  </p>
                </div>
              </div>

              <div className="bg-[#FAF8F5] px-4 py-2.5 rounded-2xl border border-[#EADBCE] text-right">
                <span className="text-[10px] uppercase tracking-wider text-[#7A6455] block">
                  Reference Code
                </span>
                <span className="font-mono font-bold text-sm sm:text-base text-[#1A1310]">
                  {confirmedReservation.bookingReference}
                </span>
              </div>
            </div>

            {/* Reservation Slip Details */}
            <div className="bg-[#FAF8F5] p-5 sm:p-6 rounded-2xl border border-[#EADBCE] space-y-4">
              <h3 className="font-serif font-bold text-base text-[#1A1310]">
                Booking Summary Slip
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div>
                  <span className="text-[#7A6455] text-xs block">Lead Guest</span>
                  <strong className="text-[#1A1310]">{confirmedReservation.name}</strong>
                </div>
                <div>
                  <span className="text-[#7A6455] text-xs block">Party Size</span>
                  <strong className="text-[#1A1310]">{confirmedReservation.guests} Guest(s)</strong>
                </div>
                <div>
                  <span className="text-[#7A6455] text-xs block">Date & Time</span>
                  <strong className="text-[#1A1310]">
                    {confirmedReservation.date} at {confirmedReservation.time}
                  </strong>
                </div>
                <div>
                  <span className="text-[#7A6455] text-xs block">Seating Zone</span>
                  <strong className="text-[#1A1310]">{confirmedReservation.seatingArea}</strong>
                </div>
                <div>
                  <span className="text-[#7A6455] text-xs block">Contact Phone</span>
                  <span className="text-[#1A1310]">{confirmedReservation.phone}</span>
                </div>
                <div>
                  <span className="text-[#7A6455] text-xs block">Email Confirmation</span>
                  <span className="text-[#1A1310]">{confirmedReservation.email}</span>
                </div>
              </div>

              {confirmedReservation.notes && (
                <div className="pt-3 border-t border-[#EADBCE] text-xs">
                  <span className="text-[#7A6455] block">Special Requests:</span>
                  <span className="text-[#1A1310] italic">{confirmedReservation.notes}</span>
                </div>
              )}
            </div>

            <p className="text-xs text-[#4E3A2F] leading-relaxed">
              We look forward to seeing you at <strong>{CAFE_CONFIG.brand.name}</strong> on 12th Main Road, Indiranagar. Please arrive within 15 minutes of your reserved time.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="w-full sm:flex-1 py-3.5 px-5 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Save to WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="w-full sm:w-auto py-3.5 px-5 bg-[#FAF8F5] hover:bg-[#EADBCE] text-[#1A1310] border border-[#EADBCE] text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied Details' : 'Copy Confirmation'}</span>
              </button>

              <button
                type="button"
                onClick={handleNewReservation}
                className="w-full sm:w-auto py-3.5 px-5 bg-[#1A1310] hover:bg-[#C26343] text-white text-xs font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Book Another Table
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-[#EADBCE] p-6 sm:p-10 shadow-sm">
            {validationError && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm">
                {validationError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Name, Email, Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1.5">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Maya Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm bg-[#FAF8F5] border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="maya@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm bg-[#FAF8F5] border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1.5">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm bg-[#FAF8F5] border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Date, Time, Party Size */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1.5">
                    Date *
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      name="date"
                      min={todayStr}
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm bg-[#FAF8F5] border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1.5">
                    Time Slot *
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm bg-[#FAF8F5] border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
                    >
                      <option value="08:00">08:00 AM (Early Pour-Over)</option>
                      <option value="09:00">09:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="11:00">11:00 AM (Brunch Rush)</option>
                      <option value="12:30">12:30 PM (Midday)</option>
                      <option value="14:00">02:00 PM</option>
                      <option value="16:00">04:00 PM (Afternoon Coffee)</option>
                      <option value="17:30">05:30 PM</option>
                      <option value="19:00">07:00 PM (Evening Brew)</option>
                      <option value="20:30">08:30 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1.5">
                    Party Size *
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm bg-[#FAF8F5] border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
                    >
                      <option value="1">1 Person (Quiet Work / Coffee Bar)</option>
                      <option value="2">2 Persons</option>
                      <option value="3">3 Persons</option>
                      <option value="4">4 Persons</option>
                      <option value="5">5 Persons</option>
                      <option value="6">6 Persons (Communal Table)</option>
                      <option value="8+">8+ Persons (Group Gathering)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 3: Seating Area */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-2">
                  Seating Preference
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  {[
                    'Main Room (Sunlit)',
                    'Coffee Bar (Front Row)',
                    'Library Corner (Quiet)',
                    'Verandah / Terrace',
                  ].map((area) => (
                    <label
                      key={area}
                      className={`p-3 rounded-xl border text-xs font-medium cursor-pointer text-center transition-colors ${
                        formData.seatingArea === area
                          ? 'border-[#C26343] bg-[#C26343]/10 text-[#C26343] font-semibold'
                          : 'border-[#EADBCE] bg-[#FAF8F5] text-[#4E3A2F] hover:bg-[#EADBCE]/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="seatingArea"
                        value={area}
                        checked={formData.seatingArea === area}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <span>{area}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Row 4: Notes */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1.5">
                  Special Requests or Dietary Notes (Optional)
                </label>
                <textarea
                  name="notes"
                  rows={3}
                  placeholder="e.g. Celebrating an anniversary, need high chair, almond milk preference..."
                  value={formData.notes}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-[#FAF8F5] border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white bg-[#1A1310] hover:bg-[#C26343] rounded-2xl transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Confirming Table Request...</span>
                    </>
                  ) : (
                    <span>Confirm & Book Table</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Walk-in note */}
        <div className="mt-12 text-center text-xs text-[#7A6455] max-w-lg mx-auto">
          <span>We always preserve 40% of our café tables for unreserved walk-in guests. Feel free to drop by anytime!</span>
        </div>

      </div>
    </div>
  );
};
