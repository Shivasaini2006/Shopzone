import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-4 text-gray-900">
          Get in Touch with Us
        </h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Have questions? We're here to help. Contact our customer support team.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Send us a Message</h2>

            {submitted && (
              <div className="bg-green-50 border border-green-400 text-green-700 px-4 py-4 rounded-lg mb-6 flex items-center gap-3">
                <span className="text-2xl">✓</span>
                <div>
                  <p className="font-semibold">Thank you for contacting us!</p>
                  <p className="text-sm">We'll get back to you as soon as possible.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400"
                  placeholder="How can we help?"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400"
                  placeholder="Please describe your inquiry in detail..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 py-3 rounded-lg font-bold transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition">
              <div className="text-4xl mb-3">📧</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Email Support</h3>
              <a href="mailto:support@shopzone.com" className="text-blue-600 hover:text-blue-700 font-semibold">
                support@shopzone.com
              </a>
              <p className="text-gray-600 text-sm mt-2">We'll respond within 24 hours</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition">
              <div className="text-4xl mb-3">📞</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Phone Support</h3>
              <a href="tel:+15551234567" className="text-blue-600 hover:text-blue-700 font-semibold">
                +1 (555) 123-4567
              </a>
              <p className="text-gray-600 text-sm mt-2">Monday - Friday: 9am - 6pm EST</p>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition">
              <div className="text-4xl mb-3">📍</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Office Address</h3>
              <p className="text-gray-700 font-semibold">
                123 Shop Street<br />
                New York, NY 10001
              </p>
              <p className="text-gray-600 text-sm mt-2">Visit us during business hours</p>
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2">FAQs</h3>
              <p className="text-gray-600 text-sm mb-3">
                Check our frequently asked questions before contacting us.
              </p>
              <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                View FAQs →
              </button>
            </div>
          </div>
        </div>

        {/* Support Channels */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Other Ways to Get Help
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center p-6 hover:bg-gray-50 rounded-lg transition">
              <div className="text-4xl mb-3">💬</div>
              <h3 className="font-bold text-gray-900 mb-2">Live Chat</h3>
              <p className="text-gray-600 text-sm">Available 24/7 for immediate assistance</p>
            </div>
            <div className="text-center p-6 hover:bg-gray-50 rounded-lg transition">
              <div className="text-4xl mb-3">📝</div>
              <h3 className="font-bold text-gray-900 mb-2">Help Center</h3>
              <p className="text-gray-600 text-sm">Browse articles and guides</p>
            </div>
            <div className="text-center p-6 hover:bg-gray-50 rounded-lg transition">
              <div className="text-4xl mb-3">📱</div>
              <h3 className="font-bold text-gray-900 mb-2">Mobile App</h3>
              <p className="text-gray-600 text-sm">Download and get quick support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
