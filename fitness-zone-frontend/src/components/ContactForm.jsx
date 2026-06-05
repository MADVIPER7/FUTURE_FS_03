import React, { useState } from 'react';
import { Send, CheckCircle, AlertTriangle } from 'lucide-react';
import api from '../services/api';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: null, text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) {
      setStatus({ type: 'error', text: 'Name and message are required fields.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: null, text: '' });

    try {
      await api.post('/contact', formData);
      setStatus({
        type: 'success',
        text: 'Thank you! Your message has been sent successfully. We will get back to you shortly.',
      });
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.error || 'Failed to send message. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="glass-card max-w-lg mx-auto">
      <h3 className="text-2xl font-bold mb-6 text-white text-gradient uppercase tracking-wide">
        Send Us a Message
      </h3>

      {status.text && (
        <div className={`mb-6 p-4 rounded-lg flex items-start gap-3 text-sm ${
          status.type === 'success' 
            ? 'bg-green-500/10 border border-green-500/20 text-green-400' 
            : 'bg-gymRed/10 border border-gymRed/20 text-gymRed'
        }`}>
          {status.type === 'success' ? (
            <CheckCircle className="h-5 w-5 shrink-0" />
          ) : (
            <AlertTriangle className="h-5 w-5 shrink-0" />
          )}
          <span>{status.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-xs font-semibold uppercase text-gray-400 mb-1.5 tracking-wider">
            Full Name <span className="text-gymRed">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className="w-full bg-gymGray-900 border border-gymGray-700/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gymRed transition-colors text-sm"
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className="block text-xs font-semibold uppercase text-gray-400 mb-1.5 tracking-wider">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full bg-gymGray-900 border border-gymGray-700/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gymRed transition-colors text-sm"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-xs font-semibold uppercase text-gray-400 mb-1.5 tracking-wider">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="98765 43210"
              className="w-full bg-gymGray-900 border border-gymGray-700/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gymRed transition-colors text-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-xs font-semibold uppercase text-gray-400 mb-1.5 tracking-wider">
            Your Message <span className="text-gymRed">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your fitness goals..."
            className="w-full bg-gymGray-900 border border-gymGray-700/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-gymRed transition-colors text-sm resize-none"
            required
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full btn-primary py-3.5 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Send size={16} />
          {submitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
