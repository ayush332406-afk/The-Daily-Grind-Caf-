import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, RefreshCw, MessageCircle } from 'lucide-react';
import { sendContactEnquiry } from '../services/api.js';
import { CAFE_CONFIG } from '../config/cafeConfig.js';

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Café Enquiry',
    message: '',
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error' | 'offline_fallback'
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setFeedbackMessage('Please fill in your name, email, and message.');
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    try {
      const response = await sendContactEnquiry(formData);

      if (response.success) {
        setStatus('success');
        setFeedbackMessage(response.message || 'Your enquiry has been successfully saved to MongoDB!');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: 'General Café Enquiry',
          message: '',
        });
      } else {
        setStatus('offline_fallback');
        setFeedbackMessage(
          response.message || 'Database is offline (MongoDB not configured on server). Your message could not be stored in a database, but you can forward it via WhatsApp.'
        );
      }
    } catch {
      setStatus('offline_fallback');
      setFeedbackMessage('Cannot reach backend server. You can forward your message directly via WhatsApp.');
    }
  };

  const handleWhatsAppForward = () => {
    const msg = encodeURIComponent(
      `Hello The Daily Grind Café!\n\n` +
      `Enquiry from: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      (formData.phone ? `Phone: ${formData.phone}\n` : '') +
      `Topic: ${formData.subject}\n\n` +
      `Message: ${formData.message}`
    );
    window.open(`https://wa.me/${CAFE_CONFIG.contact.whatsappNumber}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#EADBCE] shadow-xs">
      <div className="mb-6">
        <h3 className="text-xl font-serif font-bold text-[#1A1310]">
          Send a Direct Enquiry
        </h3>
        <p className="text-xs text-[#7A6455] mt-1">
          Questions about coffee origins, wholesale beans, or catering? This form submits directly to our MongoDB backend.
        </p>
      </div>

      {status === 'success' && (
        <div className="mb-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm flex items-start gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Message Received & Persisted!</p>
            <p className="mt-0.5 text-emerald-800 text-xs">{feedbackMessage}</p>
          </div>
        </div>
      )}

      {status === 'offline_fallback' && (
        <div className="mb-5 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm space-y-2">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Database Offline (MongoDB Not Running)</p>
              <p className="mt-0.5 text-amber-800 text-xs">{feedbackMessage}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleWhatsAppForward}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Forward Enquiry on WhatsApp</span>
          </button>
        </div>
      )}

      {status === 'error' && (
        <div className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-xs sm:text-sm flex items-start gap-2.5">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Validation Notice</p>
            <p className="mt-0.5 text-red-800 text-xs">{feedbackMessage}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
              Your Name *
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="e.g. Maya Sharma"
              value={formData.name}
              onChange={handleChange}
              disabled={status === 'submitting'}
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="e.g. maya@example.com"
              value={formData.email}
              onChange={handleChange}
              disabled={status === 'submitting'}
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
              Phone Number (Optional)
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="e.g. +91 98765 43210"
              value={formData.phone}
              onChange={handleChange}
              disabled={status === 'submitting'}
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
              Topic
            </label>
            <select
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              disabled={status === 'submitting'}
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none cursor-pointer"
            >
              <option value="General Café Enquiry">General Café Enquiry</option>
              <option value="Whole Bean Sourcing">Whole Bean Sourcing</option>
              <option value="Catering & Bulk Bakes">Catering & Bulk Bakes</option>
              <option value="Events & Private Table">Private Events & Gatherings</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#4E3A2F] mb-1">
            Message *
          </label>
          <textarea
            name="message"
            required
            rows={3}
            placeholder="Tell us what you would like to know..."
            value={formData.message}
            onChange={handleChange}
            disabled={status === 'submitting'}
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#EADBCE] rounded-xl text-[#1A1310] focus:border-[#C26343] focus:outline-none resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#261C17] hover:bg-[#C26343] active:bg-[#A85033] text-white text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:opacity-60 shadow-xs"
        >
          {status === 'submitting' ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Submitting to Database...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
