"use client";

import { useState, FormEvent } from "react";

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  productInterest: string;
  message: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    company: "",
    email: "",
    phone: "",
    productInterest: "Glove Integrity Testers",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        productInterest: "Glove Integrity Testers",
        message: "",
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="flex flex-col gap-0">
      {/* Hero */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-brand)] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Get in Touch
          </h1>
          <p className="text-lg text-[var(--color-brand-50)] max-w-2xl mx-auto">
            Contact our team to discuss your bio decontamination needs
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Send us a Message
            </h2>

            {submitted ? (
              <div className="bg-[var(--color-accent)] text-white p-6 rounded-lg">
                <h3 className="text-lg font-bold mb-2">Thank You!</h3>
                <p>
                  Your message has been received. We'll get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-brand)] focus:border-transparent outline-none"
                    placeholder="Your name"
                  />
                </div>

                {/* Company */}
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-brand)] focus:border-transparent outline-none"
                    placeholder="Your company"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-brand)] focus:border-transparent outline-none"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-brand)] focus:border-transparent outline-none"
                    placeholder="(555) 000-0000"
                  />
                </div>

                {/* Product Interest */}
                <div>
                  <label
                    htmlFor="productInterest"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    Product Interest
                  </label>
                  <select
                    id="productInterest"
                    name="productInterest"
                    value={formData.productInterest}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-brand)] focus:border-transparent outline-none bg-white"
                  >
                    <option>Glove Integrity Testers</option>
                    <option>VHP Generators</option>
                    <option>Validation Systems</option>
                    <option>Decontamination Services</option>
                    <option>Other</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-gray-900 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-brand)] focus:border-transparent outline-none resize-none"
                    placeholder="Tell us about your needs..."
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-[var(--color-brand)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--color-brand-dark)] transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Contact Information
            </h2>

            <div className="space-y-8">
              {/* Address */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Address
                </h3>
                <p className="text-gray-700">
                  220 Brew Street, Suite 301<br />
                  Port Moody, BC, Canada
                </p>
              </div>

              {/* Email */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Email
                </h3>
                <a
                  href="mailto:service@biodeconta.com"
                  className="text-[var(--color-brand)] hover:text-[var(--color-brand-dark)] transition-colors"
                >
                  service@biodeconta.com
                </a>
              </div>

              {/* Phone */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Phone
                </h3>
                <p className="text-gray-700">
                  Contact us via email for phone inquiries
                </p>
              </div>

              {/* Hours */}
              <div className="bg-[var(--color-brand-50)] p-6 rounded-lg border border-[var(--color-brand-100)]">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Response Time
                </h3>
                <p className="text-gray-700">
                  We typically respond to inquiries within 24 business hours. For urgent matters, please indicate that in your message.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            How Can We Help?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Product Inquiry */}
            <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
              <div className="w-16 h-16 bg-[var(--color-brand-50)] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-[var(--color-brand)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Product Information
              </h3>
              <p className="text-gray-600 mb-4">
                Learn more about our glove testers, VHP generators, and validation systems.
              </p>
              <a
                href="#"
                className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors"
              >
                Explore Products →
              </a>
            </div>

            {/* Service Request */}
            <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
              <div className="w-16 h-16 bg-[var(--color-brand-50)] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-[var(--color-brand)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Decontamination Services
              </h3>
              <p className="text-gray-600 mb-4">
                Schedule a decontamination service for your facility with our certified technicians.
              </p>
              <a
                href="#"
                className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors"
              >
                Learn About Services →
              </a>
            </div>

            {/* Technical Support */}
            <div className="bg-white p-8 rounded-lg border border-gray-200 text-center">
              <div className="w-16 h-16 bg-[var(--color-brand-50)] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-[var(--color-brand)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Technical Support
              </h3>
              <p className="text-gray-600 mb-4">
                Get technical assistance with our products and systems.
              </p>
              <a
                href="#"
                className="text-[var(--color-brand)] font-semibold hover:text-[var(--color-brand-dark)] transition-colors"
              >
                Contact Support →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
