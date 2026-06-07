import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChevronLeft,
  faChevronRight,
  faSearch,
  faBus,
  faClock,
  faShieldAlt,
  faSnowflake,
  faWifi,
  faTv,
  faCouch,
} from '@fortawesome/free-solid-svg-icons';

interface HomeProps {
  setCurrentPage: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ setCurrentPage }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'FAISAL MOVERS',
      subtitle: 'SPECIAL BOOKING SERVICES',
      image: 'https://images.unsplash.com/photo-1516822982484-d2235882d8b02f0b54?w=1600&auto=format&fit=crop',
      cta: 'Book Now',
    },
    {
      title: 'PREMIUM COACH SERVICE',
      subtitle: 'LUXURY INTERIORS • WIFI • AC',
      image: 'https://images.unsplash.com/photo-1569050267377-a9bc1d5f916d7d1c1?w=1600&auto=format&fit=crop',
      cta: 'Explore',
    },
    {
      title: 'NATIONWIDE COVERAGE',
      subtitle: '50+ CITIES • 500+ DAILY TRIPS',
      image: 'https://images.unsplash.com/photo-1474480209258-b1e4d9ac25f006bcb?w=1600&auto=format&fit=crop',
      cta: 'View Routes',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const features = [
    { icon: faShieldAlt, title: 'Safe Travel', text: 'Fully insured, regularly inspected fleet with professional drivers.' },
    { icon: faSnowflake, title: 'Luxury Coaches', text: 'Air-conditioned, reclining seats with ample legroom.' },
    { icon: faWifi, title: 'Free WiFi', text: 'Stay connected throughout your journey with onboard WiFi.' },
    { icon: faTv, title: 'Entertainment', text: 'Movies, music and charging ports at every seat.' },
    { icon: faCouch, title: 'Comfort Rest', text: 'Blanket, pillow and water bottle on every seat.' },
    { icon: faClock, title: 'On Time', text: '99.7% on-time departure record across all routes.' },
  ];

  const popularRoutes = [
    { from: 'Islamabad', to: 'Lahore', price: '2,500', duration: '4h 30m', time: 'Multiple' },
    { from: 'Lahore', to: 'Karachi', price: '4,500', duration: '12h 00m', time: 'Daily' },
    { from: 'Islamabad', to: 'Karachi', price: '6,500', duration: '16h 30m', time: 'Daily' },
    { from: 'Lahore', to: 'Multan', price: '1,800', duration: '3h 30m', time: 'Multiple' },
  ];

  return (
    <div>
      {/* Hero Slider */}
      <section className="relative h-[550px] overflow-hidden">
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-700 ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/40" />
            <div className="absolute inset-0 bg-black/30" />
          </div>
        ))}

        {/* Hero Content */}
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="bg-black/50 backdrop-blur-sm border border-yellow-900/60 p-8 md:p-12 rounded-lg max-w-2xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-black text-gold mb-3 tracking-wider drop-shadow-lg">
                {slides[currentSlide].title}
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-6 tracking-widest font-light">
                {slides[currentSlide].subtitle}
              </p>
              <button
                onClick={() => setCurrentPage('booking')}
                className="btn-gold px-10 py-3 rounded-full text-lg font-bold uppercase tracking-wider shadow-xl"
              >
                {slides[currentSlide].cta}
              </button>
            </div>
          </div>
        </div>

        {/* Arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-gold text-2xl hover:bg-yellow-900/80 transition z-20"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 text-gold text-2xl hover:bg-yellow-900/80 transition z-20"
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>

        {/* Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-3 h-3 rounded-full transition ${
                idx === currentSlide ? 'bg-yellow-500' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Quick Booking Bar */}
      <section className="relative z-20 -mt-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="card-gold rounded-xl p-6 grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label className="text-gold text-sm font-bold block mb-2">FROM</label>
              <select className="w-full bg-charcoal">
                <option>Islamabad</option>
                <option>Lahore</option>
                <option>Karachi</option>
                <option>Multan</option>
              </select>
            </div>
            <div>
              <label className="text-gold text-sm font-bold block mb-2">TO</label>
              <select className="w-full">
                <option>Lahore</option>
                <option>Islamabad</option>
                <option>Karachi</option>
                <option>Multan</option>
              </select>
            </div>
            <div>
              <label className="text-gold text-sm font-bold block mb-2">DATE</label>
              <input type="date" className="w-full" defaultValue="2026-05-03" />
            </div>
            <div>
              <label className="text-gold text-sm font-bold block mb-2">RETURN</label>
              <input type="date" className="w-full" defaultValue="2026-05-06" />
            </div>
            <div className="flex items-end">
              <button
                onClick={() => setCurrentPage('booking')}
                className="btn-gold w-full py-2.5 rounded-lg font-bold tracking-wider"
              >
                <FontAwesomeIcon icon={faSearch} className="mr-2" /> SEARCH BUS
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-black text-gold mb-3">WHY CHOOSE FAISAL MOVERS</h2>
            <div className="w-24 h-1 gold-gradient mx-auto rounded-full" />
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Experience travel like never before with Pakistan's most trusted bus service
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className="card-elevated p-6 rounded-xl hover:border-yellow-700 transition group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition">
                  <FontAwesomeIcon icon={f.icon} />
                </div>
                <h3 className="text-gold text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-gray-400 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-16 bg-gradient-to-b from-transparent to-yellow-900/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-gold mb-3">POPULAR ROUTES</h2>
            <div className="w-24 h-1 gold-gradient mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {popularRoutes.map((r, i) => (
              <div key={i} className="card-gold rounded-xl p-6 text-center">
              <div className="text-gold font-black text-3xl mb-3">
                {r.from}
              </div>
              <div className="text-6xl my-2">
                <FontAwesomeIcon icon={faBus} />
              </div>
              <div className="text-gold font-black text-2xl mb-4">{r.to}</div>
              <div className="border-t border-yellow-900/60 pt-4 space-y-1 text-sm text-gray-300">
                <div>
                  <FontAwesomeIcon icon={faClock} className="mr-2" />Duration: {r.duration}
                </div>
                <div>
                  <FontAwesomeIcon icon={faClock} className="mr-2" />{r.time}
                </div>
                <div className="text-gold text-xl font-black mt-3">
                  PKR {r.price}/-
                </div>
              </div>
              <button
                onClick={() => setCurrentPage('booking')}
                className="btn-gold px-6 py-2 rounded-full text-sm font-bold mt-4 w-full"
              >
                BOOK NOW
              </button>
            </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="gold-gradient rounded-2xl p-10 md:p-16 text-center text-black relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-black mb-4">READY TO TRAVEL?</h2>
              <p className="text-lg md:text-xl font-semibold mb-8 max-w-2xl mx-auto">
                Book your ticket now and experience the premium travel experience with Faisal Movers
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <button
                  onClick={() => setCurrentPage('booking')}
                  className="bg-black text-gold px-10 py-4 rounded-full font-black tracking-wider hover:bg-gray-900 transition shadow-xl text-lg"
                >
                  BOOK ONLINE
                </button>
                <button
                  onClick={() => setCurrentPage('special')}
                  className="bg-white text-black px-10 py-4 rounded-full font-black tracking-wider hover:bg-gray-100 transition shadow-xl text-lg"
                >
                  SPECIAL BOOKING
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
