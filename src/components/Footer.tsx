import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMapMarkerAlt, faPhone, faEnvelope, faClock } from '@fortawesome/free-solid-svg-icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t-2 border-yellow-900/50 mt-16 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center text-black font-black shadow-lg">
              FF
            </div>
            <div>
              <div className="text-gold font-black text-lg">FAISAL MOVERS</div>
              <div className="text-xs text-gray-400 tracking-widest">SINCE 1990</div>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Pakistan's largest and most reliable bus network. Connecting cities with premium comfort, safety, and on-time service.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-gold font-bold text-lg mb-4 border-b border-yellow-900/50 pb-2">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="hover:text-gold cursor-pointer transition">› About Us</li>
            <li className="hover:text-gold cursor-pointer transition">› Online Booking</li>
            <li className="hover:text-gold cursor-pointer transition">› Special Booking</li>
            <li className="hover:text-gold cursor-pointer transition">› Career</li>
            <li className="hover:text-gold cursor-pointer transition">› Blogs</li>
            <li className="hover:text-gold cursor-pointer transition">› Contact</li>
          </ul>
        </div>

        {/* Top Routes */}
        <div>
          <h3 className="text-gold font-bold text-lg mb-4 border-b border-yellow-900/50 pb-2">Top Routes</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="hover:text-gold cursor-pointer transition">› Islamabad → Lahore</li>
            <li className="hover:text-gold cursor-pointer transition">› Lahore → Karachi</li>
            <li className="hover:text-gold cursor-pointer transition">› Islamabad → Karachi</li>
            <li className="hover:text-gold cursor-pointer transition">› Lahore → Multan</li>
            <li className="hover:text-gold cursor-pointer transition">› Islamabad → Peshawar</li>
            <li className="hover:text-gold cursor-pointer transition">› Karachi → Quetta</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-gold font-bold text-lg mb-4 border-b border-yellow-900/50 pb-2">Contact</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-start gap-2">
              <span className="text-gold"><FontAwesomeIcon icon={faMapMarkerAlt} /></span>
              <span>Plot # 22, Sector H-9, Islamabad, Pakistan</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold"><FontAwesomeIcon icon={faPhone} /></span>
              <span>+92-111-22-9999</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold"><FontAwesomeIcon icon={faEnvelope} /></span>
              <span>info@faisalmovers.com.pk</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-gold"><FontAwesomeIcon icon={faClock} /></span>
              <span>24/7 Customer Support</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-yellow-900/40 mt-10 pt-6 text-center text-gray-500 text-sm">
        © 2026 Faisal Movers. All Rights Reserved. | Designed with ❤️ in Pakistan
      </div>
    </footer>
  );
};

export default Footer;
