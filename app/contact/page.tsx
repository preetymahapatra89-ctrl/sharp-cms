'use client';

import { useState } from 'react';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    /*     subject: '',
     */ message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${STRAPI_URL}/api/contact-messages-plural`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: formData }),
      });

      if (!res.ok) throw new Error('Failed');

      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      alert('Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="max-w-xl mx-auto p-6" aria-labelledby="contact-heading">
      <h1 className="text-3xl font-bold mb-6" id="contact-heading">
        Connect With Us
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4" aria-label="Contact form">
        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          aria-label="Your name"
          required
          className="w-full p-3 border rounded"
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          aria-label="Your email address"
          required
          className="w-full p-3 border rounded"
        />

        {/* <input
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
          className="w-full p-3 border rounded"
        /> */}

        <textarea
          name="message"
          placeholder="Message"
          value={formData.message}
          onChange={handleChange}
          aria-label="Your message"
          required
          rows={5}
          className="w-full p-3 border rounded"
        />

        <button
          type="submit"
          disabled={loading}
          aria-label={loading ? 'Sending message' : 'Send message'}
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          {loading ? 'Sending...' : 'Send Message'}
        </button>

        {success && (
          <p className="text-green-600" role="alert" aria-live="polite">
            Message sent successfully!
          </p>
        )}
      </form>
    </section>
  );
}
