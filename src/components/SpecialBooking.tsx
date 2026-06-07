import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHeart,
  faBuilding,
  faGraduationCap,
  faMosque,
  faUmbrellaBeach,
  faFutbol,
  faUsers,
  faCalendar,
  faCheck,
  faPhone,
} from '@fortawesome/free-solid-svg-icons';

interface SpecialBookingProps {
  goToPayment: (details: { origin: string; destination: string; date: string; returnDate: string; price: string }) => void;
}

const SpecialBooking: React.FC<SpecialBookingProps> = ({ goToPayment }) => {
  const [formData, setFormData] = useState({
    service: 'Wedding Bus',
    passengers: '50',
    origin: 'Islamabad',
    destination: 'Lahore',
    date: '2026-06-15',
    duration: '1 day',
    name: '',
    phone: '',
    email: '',
    specialRequests: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const services = [
    { name: 'Wedding Bus', icon: faHeart, desc: 'Luxury coaches for weddings & valima' },
    { name: 'Corporate Charter', icon: faBuilding, desc: 'Executive buses for corporate events' },
    { name: 'School Trips', icon: faGraduationCap, desc: 'Educational & school tours' },
    { name: 'Religious Tours', icon: faMosque, desc: 'Hajj, Umrah & Ziyarat packages' },
    { name: 'Family Vacation', icon: faUmbrellaBeach, desc: 'Custom family trips & holidays' },
    { name: 'Sports Team', icon: faFutbol, desc: 'Team travel for sports events' },
    { name: 'Group Booking', icon: faUsers, desc: 'Large group reservations' },
    { name: 'Long Term Lease', icon: faCalendar, desc: 'Monthly/yearly bus leasing' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      goToPayment({
        origin: formData.origin,
        destination: formData.destination,
        date: formData.date,
        returnDate: formData.date,
        price: '25,000/-',
      });
    }, 2500);
  };

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-gold mb-3">SPECIAL BOOKING SERVICES</h1>
          <div className="w-24 h-1 gold-gradient mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Customized bus charters for weddings, corporate events, family trips & special occasions
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {services.map((s) => (
            <div
              key={s.name}
              onClick={() => setFormData({ ...formData, service: s.name })}
              className={`card-elevated rounded-xl p-5 text-center cursor-pointer transition ${
                formData.service === s.name ? 'border-yellow-600 ring-2 ring-yellow-700' : ''
              }`}
            >
              <div className="text-5xl mb-3">
                <FontAwesomeIcon icon={s.icon} />
              </div>
              <div className="text-gold font-bold mb-1 text-sm">{s.name}</div>
              <div className="text-gray-400 text-xs">{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card-gold rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-yellow-100 mb-6 text-center">
              {formData.service} - Booking Request
            </h2>

            {submitted && (
              <div className="bg-green-900/50 border border-green-700 text-green-200 p-4 rounded-lg mb-5 text-center">
                ✓ Request sent! Redirecting to payment...
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-yellow-100 font-bold text-sm block mb-2">Passengers</label>
                  <input
                    type="number"
                    value={formData.passengers}
                    onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                    className="w-full bg-yellow-900/70 border-yellow-700 text-yellow-100"
                  />
                </div>
                <div>
                  <label className="text-yellow-100 font-bold text-sm block mb-2">Duration</label>
                  <select
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="w-full bg-yellow-900/70 border-yellow-700 text-yellow-100"
                  >
                    <option>1 day</option>
                    <option>2 days</option>
                    <option>3 days</option>
                    <option>1 week</option>
                    <option>2 weeks</option>
                    <option>1 month+</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-yellow-100 font-bold text-sm block mb-2">Origin</label>
                  <input
                    type="text"
                    value={formData.origin}
                    onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                    className="w-full bg-yellow-900/70 border-yellow-700 text-yellow-100"
                  />
                </div>
                <div>
                  <label className="text-yellow-100 font-bold text-sm block mb-2">Destination</label>
                  <input
                    type="text"
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full bg-yellow-900/70 border-yellow-700 text-yellow-100"
                  />
                </div>
              </div>

              <div>
                <label className="text-yellow-100 font-bold text-sm block mb-2">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-yellow-900/70 border-yellow-700 text-yellow-100"
                />
              </div>

              <div>
                <label className="text-yellow-100 font-bold text-sm block mb-2">Special Requests</label>
                <textarea
                  rows={3}
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full bg-yellow-900/70 border-yellow-700 text-yellow-100 resize-none"
                  placeholder="Any special requirements..."
                />
              </div>

              <button
                type="submit"
                className="btn-gold w-full py-3 rounded-lg font-black tracking-wider text-lg"
              >
                SUBMIT BOOKING REQUEST
              </button>
            </form>
          </div>

          {/* Right Side - Features & Contact */}
          <div className="space-y-6">
            <div className="card-elevated rounded-2xl p-6">
              <h3 className="text-gold text-xl font-bold mb-4">Why Special Booking?</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="text-gold text-xl"><FontAwesomeIcon icon={faCheck} /></span>
                  <span><strong className="text-gold">Custom Itineraries:</strong> We design routes based on your needs.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold text-xl">✓</span>
                  <span><strong className="text-gold">Dedicated Coach:</strong> Your private bus for the entire trip.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold text-xl">✓</span>
                  <span><strong className="text-gold">Premium Amenities:</strong> WiFi, AC, entertainment & refreshments.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold text-xl">✓</span>
                  <span><strong className="text-gold">24/7 Support:</strong> Round-the-clock assistance during your trip.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gold text-xl">✓</span>
                  <span><strong className="text-gold">Flexible Timing:</strong> Choose pickup & drop-off times that suit you.</span>
                </li>
              </ul>
            </div>

            <div className="gold-gradient rounded-2xl p-8 text-black text-center">
              <div className="text-5xl mb-3"><FontAwesomeIcon icon={faPhone} /></div>
              <h3 className="text-2xl font-black mb-2">NEED HELP?</h3>
              <p className="font-semibold mb-4">Call our Special Booking Team 24/7</p>
              <div className="text-3xl font-black mb-2">+92-111-22-9999</div>
              <div className="font-bold">special@faisalmovers.com</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialBooking;
