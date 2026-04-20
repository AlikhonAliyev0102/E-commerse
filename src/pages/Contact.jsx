import { useState } from "react";
import Button from "../components/Button";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container-tight py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
        <div>
          <h1 className="font-display text-display-md md:text-display-lg text-luxury-black mb-4">
            Contact us
          </h1>
          <p className="text-luxury-stone mb-8 max-w-md">
            Have a question or feedback? We&apos;d love to hear from you.
          </p>
          <div className="space-y-6 text-luxury-charcoal">
            <div>
              <p className="text-xs uppercase tracking-wider text-luxury-stone mb-1">Email</p>
              <a href="mailto:hello@alishop.e" className="hover:text-luxury-gold transition-colors duration-200">
                hello@alishop.e
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-luxury-stone mb-1">Customer support</p>
              <p>Mon – Fri, 9:00 – 18:00</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-luxury-stone mb-1">Returns & exchanges</p>
              <a href="mailto:returns@alishop.e" className="hover:text-luxury-gold transition-colors duration-200">
                returns@alishop.e
              </a>
            </div>
          </div>
        </div>

        <div className="bg-luxury-cream/30 border border-luxury-cream rounded-sm p-6 md:p-8 shadow-card">
          <h2 className="font-display text-lg font-semibold text-luxury-black mb-6">Send a message</h2>
          {submitted ? (
            <p className="text-luxury-charcoal">
              Thank you for your message. We&apos;ll get back to you shortly.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-luxury-charcoal mb-1">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold bg-luxury-offwhite"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-luxury-charcoal mb-1">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold bg-luxury-offwhite"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-luxury-charcoal mb-1">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold bg-luxury-offwhite"
                  placeholder="Order, product, or general"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-luxury-charcoal mb-1">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2 border border-luxury-cream rounded-sm focus:outline-none focus:ring-2 focus:ring-luxury-gold/50 focus:border-luxury-gold bg-luxury-offwhite resize-none"
                  placeholder="How can we help?"
                  required
                />
              </div>
              <Button type="submit" variant="gold">Send message</Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
