import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { FaChevronRight, FaSpinner } from 'react-icons/fa';
import { sendContactEmail } from '../../services/emailService';
import { Button } from '../common/Button';

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    try {
      await sendContactEmail(formData);
      toast.success('Thank you! I will get back to you shortly.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      toast.error('Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses =
    'w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/12 text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all text-sm';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className={inputClasses}
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
          Subject
        </label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="Engineering Role / Project Collaboration"
          className={inputClasses}
        />
      </div>

      <div>
        <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2">
          Your Message *
        </label>
        <textarea
          name="message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell me about the role, timeline, or system you're building..."
          required
          className={`${inputClasses} resize-none`}
        />
        <p className="text-[11px] font-mono text-zinc-500 mt-2">
          I&apos;ll never share your data with anyone else. Pinky promise!
        </p>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={isSubmitting}
        icon={isSubmitting ? FaSpinner : FaChevronRight}
        className="w-full"
      >
        {isSubmitting ? 'Please wait...' : 'Send Message'}
      </Button>
    </form>
  );
};

export default ContactForm;
