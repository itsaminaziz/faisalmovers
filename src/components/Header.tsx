import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEnvelope,
  faPhone,
  faHome,
  faTicket,
  faShieldAlt,
  faBriefcase,
  faPen,
  faMapMarkerAlt,
  faTh,
  faRss,
} from '@fortawesome/free-solid-svg-icons';
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faLinkedin,
  faPinterest,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'contact', label: 'CONTACT' },
    { id: 'booking', label: 'ONLINE BOOKING' },
    { id: 'special', label: 'SPECIAL BOOKING' },
    { id: 'career', label: 'CAREER' },
    { id: 'blogs', label: 'BLOGS' },
    { id: 'cities', label: 'CITIES' },
  ];

  const iconMap: Record<string, any> = {
    home: faHome,
    contact: faPhone,
    booking: faTicket,
    special: faShieldAlt,
    career: faBriefcase,
    blogs: faPen,
    cities: faMapMarkerAlt,
  };

  return (
    <header className="w-full bg-black border-b border-yellow-900/40 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="gold-gradient text-black">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap justify-between items-center text-sm font-semibold">
          <div className="flex items-center gap-6 flex-wrap">
            <span className="flex items-center gap-2">
              <FontAwesomeIcon icon={faEnvelope} /> info@faisalmovers.com.pk
            </span>
            <span className="flex items-center gap-2">
              <FontAwesomeIcon icon={faPhone} /> +92-111-22-9999
            </span>
          </div>
          <div className="flex items-center gap-3 text-base">
            <span title="Facebook">
              <FontAwesomeIcon icon={faFacebookF} />
            </span>
            <span title="Twitter">
              <FontAwesomeIcon icon={faTwitter} />
            </span>
            <span title="Instagram">
              <FontAwesomeIcon icon={faInstagram} />
            </span>
            <span title="LinkedIn">
              <FontAwesomeIcon icon={faLinkedin} />
            </span>
            <span title="Pinterest">
              <FontAwesomeIcon icon={faPinterest} />
            </span>
            <span title="YouTube">
              <FontAwesomeIcon icon={faYoutube} />
            </span>
            <span title="RSS">
              <FontAwesomeIcon icon={faRss} />
            </span>
            <span title="Email">
              <FontAwesomeIcon icon={faEnvelope} />
            </span>
            <span title="Phone">
              <FontAwesomeIcon icon={faPhone} />
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap justify-between items-center gap-4">
        <div
          onClick={() => setCurrentPage('home')}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="w-12 h-12 rounded-full gold-gradient flex items-center justify-center text-black font-black text-xl shadow-lg">
            FF
          </div>
          <div className="hidden sm:block">
            <div className="text-gold font-black text-xl tracking-wider">FAISAL MOVERS</div>
            <div className="text-xs text-gray-400 tracking-widest">PREMIUM BUS SERVICE</div>
          </div>
        </div>

        <nav className="flex flex-wrap items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`nav-link ${currentPage === item.id ? 'ring-2 ring-yellow-200' : ''}`}
            >
              <span className="mr-1">
                <FontAwesomeIcon icon={iconMap[item.id]} />
              </span>
              {item.label}
            </button>
          ))}
          <button className="ml-2 w-9 h-9 rounded-lg bg-yellow-900/60 text-gold hover:bg-yellow-800 transition">
            <FontAwesomeIcon icon={faTh} />
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
