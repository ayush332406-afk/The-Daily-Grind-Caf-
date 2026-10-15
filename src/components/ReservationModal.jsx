import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, Users, Phone, Mail, User, Coffee, CheckCircle2, AlertCircle, RefreshCw, MessageCircle, Copy, Check } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig.js';
import { sendReservationRequest } from '../services/api.js';

export const ReservationModal = ({ isOpen, onClose }) => {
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

  const [submissionStatus, setSubmissionStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'offline_fallback' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const [validationError, setValidationError] = useState('');
  const [copied, setCopied] = useState(false);
  const [lastSubmittedId, setLastSubmittedId] = useState(null);

  // Close modal on Escape key & Lock background body scrolling
  useEffect(() => {
    if (!isOpen) return;

    // Save previous overflow style
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError('');
  };

  const composeWhatsAppMessage = () => {
    return (
      `Hello The Daily Grind Café!\n\n` +
      `I would like to request a table reservation:\n` +
      `• Guest Name: ${formData.name || 'Guest'}\n` +
      `• Contact: ${formData.phone} | ${formData.email}\n` +
      `• Date: ${formData.date}\n` +
      `• Time: ${formData.time}\n` +
      `• Party Size: ${formData.guests} Person(s)\n` +
      `• Seating Area: ${formData.seatingArea}\n` +
      (formData.notes ? `• Special Requests: ${formData.notes}\n` : '') +
      `\nPlease let me know if this table can be reserved. Thank you!`
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    // Client-side validations
    if (!formData.name.trim()) {
      setValidationError('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setValidationError('Please provide a valid email address for confirmation.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 8) {
      setValidationError('Please enter a valid phone number (at least 8 digits).');
      return;
    }
    if (!formData.date) {
      setValidationError('Please select a reservation date.');
      return;
    }
    if (formData.date < todayStr) {
      setValidationError('Reservation date cannot be in the past.');
      return;
    }
    if (!formData.time) {
      setValidationError('Please choose your preferred time.');
      return;
    }

    setSubmissionStatus('submitting');
    setStatusMessage('');

    try {
      const res = await sendReservationRequest(formData);

      if (res.success) {
        setSubmissionStatus('success');
        setLastSubmittedId(res.data?.id || 'PENDING');
        setStatusMessage(
          res.message ||
            'Reservation request submitted successfully! Your request is currently PENDING confirmation by the café staff.'
        );
      } else if (res.offline || res.message?.includes('database is currently not connected') || res.message?.includes('Database unavailable')) {
        // Honest offline mode handling when MongoDB is not running locally
        setSubmissionStatus('offline_fallback');
        setStatusMessage(
          'Online reservation database is currently offline (MongoDB is not configured on this environment). Your details have not been saved to a database, but you can immediately forward this booking request to our team via WhatsApp or phone!'
        );
      } else {
        setSubmissionStatus('error');
        setStatusMessage(res.message || 'Unable to submit reservation request. Please try again or contact us directly.');
      }
    } catch (err) {
      setSubmissionStatus('offline_fallback');
      setStatusMessage(
        'Unable to reach backend reservation service. MongoDB or backend may be offline. You can immediately send your reservation details to our café via WhatsApp.'
      );
    }
  };

  const handleWhatsAppSend = () => {
    const encoded = encodeURIComponent(composeWhatsAppMessage());
    const url = `https://wa.me/${CAFE_CONFIG.contact.whatsappNumber}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(composeWhatsAppMessage());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleResetForm = () => {
    setSubmissionStatus('idle');
    setValidationError('');
    setStatusMessage('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1A1310]/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-title"
      onClick={onClose}
    >
      <div
        className="relative max-w-xl w-full max-h-[92vh] overflow-y-auto bg-[#FAF8F5] rounded-3xl border border-[#EADBCE] shadow-2xl p-5 sm:p-7 md:p-8 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full text-[#7A6455] hover:text-[#1A1310] hover:bg-[#EADBCE]/50 transition-colors focus-visible:outline-2 focus-visible:outline-[#C26343] cursor-pointer"
          aria-label="Close reservation dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6 pr-8">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C26343] mb-1.5">
            <Coffee className="w-4 h-4 stroke-[2]" />
            <span>Table Reservation Request</span>
          </div>
          <h2 id="reservation-title" className="text-2xl sm:text-3xl font-serif font-bold text-[#1A1310] tracking-tight">
            Reserve Your Morning Table
          </h2>
          <p className="text-xs sm:text-sm text-[#4E3A2F] mt-1.5 leading-relaxed">
            We hold tables for pour-over tastings, quiet work, and morning gatherings. Submitting a request creates a pending reservation; our team will confirm table availability.
          </p>
        </div>

        {/* --- VIEW 1: SUCCESS STATE (When MongoDB saved the reservation) --- */}
        {submissionStatus === 'success' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
              <div className="flex items-center gap-2 text-emerald-700 font-semibold text-base">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Reservation Request Received!</span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed">
                Thank you, <strong>{formData.name}</strong>. Your request for a table for <strong>{formData.guests}</strong> on <strong>{formData.date}</strong> at <strong>{formData.time}</strong> has been saved.
              </p>
              <div className="pt-2 text-xs text-emerald-700 border-t border-emerald-200/70">
                <span className="font-semibold uppercase tracking-wider">Status:</span>{' '}
                <span className="bg-emerald-200/70 text-emerald-900 px-2 py-0.5 rounded font-mono text-[11px]">
                  PENDING REVIEW (Ref: {String(lastSubmittedId).slice(-6)})
                </span>
                <p className="mt-1 text-[11px] text-emerald-800">
                  Our host will contact you at <strong>{formData.phone}</strong> or <strong>{formData.email}</strong> to verify table readiness.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-4 text-xs sm:text-sm font-semibold text-white bg-[#25D366] hover:bg-[#20ba59] rounded-xl transition-colors cursor-pointer shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open in WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex items-center justify-center py-3 px-6 text-xs sm:text-sm font-semibold text-[#1A1310] bg-[#EADBCE]/60 hover:bg-[#EADBCE] rounded-xl transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}

        {/* --- VIEW 2: HONEST OFFLINE FALLBACK (When MongoDB is not configured) --- */}
        {submissionStatus === 'offline_fallback' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 space-y-3">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-sm sm:text-base text-amber-900">
                    Database Offline Notice (MongoDB Not Configured)
                  </h4>
                  <p className="text-xs sm:text-sm text-amber-800 mt-1 leading-relaxed">
                    Online database persistence is unavailable because MongoDB is not currently running on this machine. Your reservation request has <strong>not been automatically recorded in a database</strong>.
                  </p>
                </div>
              </div>

              {/* Summary of what user entered */}
              <div className="p-3.5 rounded-xl bg-white/80 border border-amber-200 text-xs text-[#261C17] space-y-1">
                <p className="font-semibold text-[#1A1310] mb-1">Your Booking Details are Ready:</p>
                <div className="grid grid-cols-2 gap-1 text-[11px] text-[#4E3A2F]">
                  <span>Name: <strong>{formData.name}</strong></span>
                  <span>Guests: <strong>{formData.guests}</strong></span>
                  <span>Date: <strong>{formData.date}</strong></span>
                  <span>Time: <strong>{formData.time}</strong></span>
                  <span>Seating: <strong>{formData.seatingArea}</strong></span>
                  <span>Phone: <strong>{formData.phone}</strong></span>
                </div>
              </div>

              <p className="text-xs text-amber-800">
                You can forward your completed details directly to our staff via WhatsApp or phone right now:
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="flex-1 flex items-center justify-center gap-2 py-3 px-5 text-xs sm:text-sm font-semibold text-white bg-[#25D366] hover:bg-[#20ba59] rounded-xl transition-colors cursor-pointer shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send via WhatsApp (+91 98765 43210)</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center justify-center gap-2 py-3 px-4 text-xs font-semibold text-[#261C17] bg-[#F5EFEB] hover:bg-[#EADBCE] border border-[#EADBCE] rounded-xl transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied Details' : 'Copy Text'}</span>
              </button>
            </div>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={handleResetForm}
                className="text-xs text-[#8C7667] hover:text-[#1A1310] underline cursor-pointer"
              >
                Edit Form Details
              </button>
            </div>
          </div>
        )}

        {/* --- VIEW 3: MAIN RESERVATION FORM --- */}
        {submissionStatus !== 'success' && submissionStatus !== 'offline_fallback' && (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            
            {/* Validation alert banner */}
            {validationError && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {/* Error from server */}
            {submissionStatus === 'error' && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}

            {/* Full Name */}
            <div>
              <label htmlFor="res-name" className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
                Full Name <span className="text-[#C26343]">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="res-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="e.g. Maya Sharma"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={submissionStatus === 'submitting'}
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="res-email" className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
                  Email Address <span className="text-[#C26343]">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="res-email"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    placeholder="maya@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={submissionStatus === 'submitting'}
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="res-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
                  Phone Number <span className="text-[#C26343]">*</span>
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="res-phone"
                    type="tel"
                    name="phone"
                    required
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={submissionStatus === 'submitting'}
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="res-date" className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
                  Reservation Date <span className="text-[#C26343]">*</span>
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="res-date"
                    type="date"
                    name="date"
                    required
                    min={todayStr}
                    value={formData.date}
                    onChange={handleChange}
                    disabled={submissionStatus === 'submitting'}
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="res-time" className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
                  Time Slot <span className="text-[#C26343]">*</span>
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="res-time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    disabled={submissionStatus === 'submitting'}
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none cursor-pointer"
                  >
                    <option value="08:00">08:00 AM (Early Roast)</option>
                    <option value="09:00">09:00 AM (Morning Brew)</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="11:00">11:00 AM (Brunch & Bakes)</option>
                    <option value="12:30">12:30 PM</option>
                    <option value="14:00">02:00 PM (Quiet Work)</option>
                    <option value="16:00">04:00 PM (Filter Kaapi Hour)</option>
                    <option value="17:30">05:30 PM</option>
                    <option value="19:00">07:00 PM (Dusk Pour-Over)</option>
                    <option value="20:30">08:30 PM (Evening Lounge)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Guests & Seating Area */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="res-guests" className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
                  Number of Guests
                </label>
                <div className="relative">
                  <Users className="w-4 h-4 text-[#8C7667] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="res-guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    disabled={submissionStatus === 'submitting'}
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none cursor-pointer"
                  >
                    <option value="1">1 Person (Solo Reading)</option>
                    <option value="2">2 Persons (Table for 2)</option>
                    <option value="3">3 Persons</option>
                    <option value="4">4 Persons (Standard Table)</option>
                    <option value="5">5 Persons</option>
                    <option value="6">6 Persons (Communal Oak)</option>
                    <option value="8">8 Persons</option>
                    <option value="10+ Group">10+ Persons (Private Gathering)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="res-seating" className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
                  Seating Zone
                </label>
                <select
                  id="res-seating"
                  name="seatingArea"
                  value={formData.seatingArea}
                  onChange={handleChange}
                  disabled={submissionStatus === 'submitting'}
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none cursor-pointer"
                >
                  <option value="Main Room (Sunlit)">Main Sunlit Room</option>
                  <option value="Espresso Bar View">Barista Counter</option>
                  <option value="Reading Nook">Quiet Book Nook</option>
                  <option value="Outdoor Veranda">Garden Veranda</option>
                </select>
              </div>
            </div>

            {/* Special Requests */}
            <div>
              <label htmlFor="res-notes" className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
                Special Requests or Dietary Notes (Optional)
              </label>
              <input
                id="res-notes"
                type="text"
                name="notes"
                maxLength={200}
                placeholder="e.g. High chair, birthday coffee pour, gluten-free bake preference"
                value={formData.notes}
                onChange={handleChange}
                disabled={submissionStatus === 'submitting'}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none transition-colors"
              />
            </div>

            {/* Action Button: Prominent "Request a Reservation" */}
            <div className="pt-3">
              <button
                type="submit"
                disabled={submissionStatus === 'submitting'}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-white bg-[#261C17] hover:bg-[#C26343] active:bg-[#A85033] rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-60 shadow-xs"
              >
                {submissionStatus === 'submitting' ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Submitting Reservation Request...</span>
                  </>
                ) : (
                  <span>Request a Reservation</span>
                )}
              </button>
            </div>

            {/* Transparent Note on Confirmation */}
            <p className="text-[11px] text-center text-[#8C7667] pt-1">
              Table reservations are pending until confirmed by our café host via email or WhatsApp.
            </p>
          </form>
        )}

      </div>
    </div>
  );
};
