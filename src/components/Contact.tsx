import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBuilding, faPhone, faEnvelope, faCommentDots } from '@fortawesome/free-solid-svg-icons';
import { faFacebook } from '@fortawesome/free-brands-svg-icons';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-gold mb-3">CONTACT US</h1>
          <div className="w-24 h-1 gold-gradient mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left Side - Info */}
          <div className="space-y-8">
            <div>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Email call, or complete the form to learn how Faisal Movers can solve your messaging problem.
              </p>
              <div className="space-y-2">
                <p className="text-gold text-lg font-semibold">info@faisalmovers.com</p>
                <p className="text-gold text-lg font-semibold">UAN: (061) 111 22 44 88</p>
              </div>
            </div>

            {/* Customer Support */}
            <div>
              <h3 className="text-gold text-xl font-bold mb-3">Customer Support</h3>
              <p className="text-gray-300 mb-2 leading-relaxed">
                Our support team is available 24/7 to address any concerns or queries you have.
              </p>
              <p className="text-gold font-semibold">support@faisalmovers.com</p>
            </div>

            {/* Media Inquiries */}
            <div>
              <h3 className="text-gold text-xl font-bold mb-3">Media Inquiries</h3>
              <p className="text-gray-300 mb-2 leading-relaxed">
                For media-related questions or press inquiries, please contact us at
              </p>
              <p className="text-gold font-semibold">mediaqueries@faisalmovers.com</p>
            </div>

            {/* Office Addresses */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="card-elevated rounded-xl p-5">
                <div className="text-3xl mb-2">
                  <FontAwesomeIcon icon={faBuilding} />
                </div>
                <h4 className="text-gold font-bold mb-1">Head Office</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Plot # 22, Sector H-9,<br />Islamabad, Pakistan
                </p>
              </div>
              <div className="card-elevated rounded-xl p-5">
                <div className="text-3xl mb-2">
                  <FontAwesomeIcon icon={faBuilding} />
                </div>
                <h4 className="text-gold font-bold mb-1">Regional Office</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Gulberg III, Main Blvd,<br />Lahore, Pakistan
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div>
            <div className="card-elevated rounded-2xl p-6 border border-yellow-900/40">
              <div className="gold-gradient text-black rounded-xl py-3 px-5 mb-6 font-bold text-center tracking-wider">
                Let's Connect
              </div>

              <h3 className="text-2xl font-bold text-gold mb-5 text-center">
                Need Call For Help?
              </h3>

              {submitted && (
                <div className="bg-green-900/50 border border-green-700 text-green-300 p-4 rounded-lg mb-5 text-center">
                  ✓ Your message has been sent. We'll get back to you shortly!
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="text-gray-300 font-semibold block mb-2">Your Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="text-gray-300 font-semibold block mb-2">Email address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="text-gray-300 font-semibold block mb-2">Your Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full resize-none"
                    placeholder="Write your message here..."
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold w-full py-3 rounded-lg font-black tracking-widest text-lg"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Social / Contact Strip */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: faPhone, label: 'Call Us', value: '+92-111-22-9999' },
            { icon: faEnvelope, label: 'Email', value: 'info@faisalmovers.com' },
            { icon: faCommentDots, label: 'Live Chat', value: '24/7 Available' },
            { icon: faFacebook, label: 'Facebook', value: '@faisalmovers' },
          ].map((item, i) => (
            <div key={i} className="card-elevated rounded-xl p-5 text-center hover:border-yellow-700 transition cursor-pointer">
              <div className="text-4xl mb-2">
                <FontAwesomeIcon icon={item.icon} />
              </div>
              <div className="text-gold font-bold">{item.label}</div>
              <div className="text-gray-400 text-sm mt-1">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;
