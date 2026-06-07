import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faBus, faTimes } from '@fortawesome/free-solid-svg-icons';

interface BookingProps {
  goToPayment: (details: { origin: string; destination: string; date: string; returnDate: string; price: string }) => void;
}

const busTimes = ['7:00 am', '9:00 am', '11:00 am', '1:00 pm', '3:00 pm', '5:00 pm', '7:00 pm', '9:00 pm'];

const cities = ['Islamabad', 'Lahore', 'Karachi', 'Multan', 'Faisalabad', 'Sargodha', 'Sawat', 'Peshawar', 'Quetta'];

const cityCode: Record<string, string> = {
  Islamabad: 'ISB',
  Lahore: 'LHR',
  Karachi: 'KHI',
  Multan: 'MUX',
  Faisalabad: 'LYP',
  Sargodha: 'SGD',
  Sawat: 'SWT',
  Peshawar: 'PEW',
  Quetta: 'UET',
};

const Booking: React.FC<BookingProps> = ({ goToPayment }) => {
  const [origin, setOrigin] = useState('Islamabad');
  const [destination, setDestination] = useState('Lahore');
  const [date, setDate] = useState('2026-05-03');
  const [returnDate, setReturnDate] = useState('2026-05-06');
  const [showModal, setShowModal] = useState(true);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const filteredResults = busTimes.slice(0, 4).map((time) => ({
    time,
    date,
    origin: cityCode[origin] || 'ISB',
    destination: cityCode[destination] || 'LHR',
    price: '3500/-',
  }));

  const handleBook = (time: string) => {
    setSelectedTime(time);
    setShowModal(false);
    goToPayment({
      origin,
      destination,
      date,
      returnDate,
      price: '3500/-',
    });
  };

  return (
    <div className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-gold mb-3">ONLINE BOOKING</h1>
          <div className="w-24 h-1 gold-gradient mx-auto rounded-full" />
          <p className="text-gray-400 mt-4">Search available buses and book your ticket instantly</p>
        </div>

        {/* Booking Search Panel */}
        <div className="card-elevated rounded-2xl p-8 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            <div>
              <label className="text-gold font-bold block mb-2">Origin</label>
              <select
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="w-full"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-gold font-bold block mb-2">Destination</label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full"
              >
                {cities.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-gold font-bold block mb-2">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-gold font-bold block mb-2">Return Date</label>
              <input
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full"
              />
            </div>
          </div>
          <div className="text-center">
            <button
              onClick={() => setShowModal(true)}
              className="btn-gold px-12 py-3 rounded-full font-bold tracking-widest text-lg"
            >
              <FontAwesomeIcon icon={faSearch} className="mr-2" /> SEARCH BUSES
            </button>
          </div>
        </div>

        {/* Search Results List */}
        <div className="mt-10 max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gold mb-5 text-center">Available Buses {origin} → {destination}</h2>
          <div className="space-y-4">
            {busTimes.map((time, i) => (
              <div key={i} className="card-elevated rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-6">
                  <div className="text-4xl">
                    <FontAwesomeIcon icon={faBus} />
                  </div>
                  <div>
                    <div className="text-gold font-black text-xl">{time}</div>
                    <div className="text-gray-400 text-sm">{date}</div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-gold font-bold text-lg">
                    {cityCode[origin]} → {cityCode[destination]}
                  </div>
                  <div className="text-gray-400 text-xs">Premium AC Coach</div>
                </div>
                <div className="text-center">
                  <div className="text-gray-400 text-sm">Duration</div>
                  <div className="text-gold font-bold">4h 30m</div>
                </div>
                <div className="text-center">
                  <div className="text-gold text-2xl font-black">PKR 3,500/-</div>
                  <button
                    onClick={() => handleBook(time)}
                    className="btn-gold px-6 py-2 rounded-lg text-sm font-bold mt-2"
                  >
                    BOOK NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="card-elevated rounded-2xl p-6 max-w-5xl w-full relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-800 text-gold hover:bg-red-900 transition font-bold"
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Search form (dark gold) */}
              <div className="card-gold rounded-xl p-8">
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-yellow-100 font-bold w-1/3 text-right">Origin</label>
                    <select
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      className="w-2/3 bg-yellow-900/80 text-yellow-100 border-yellow-700"
                    >
                      {cities.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-yellow-100 font-bold w-1/3 text-right">Destination</label>
                    <select
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-2/3 bg-yellow-900/80 text-yellow-100 border-yellow-700"
                    >
                      {cities.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-yellow-100 font-bold w-1/3 text-right">Date</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-2/3 bg-yellow-900/80 text-yellow-100 border-yellow-700"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-yellow-100 font-bold w-1/3 text-right">Return Date</label>
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-2/3 bg-yellow-900/80 text-yellow-100 border-yellow-700"
                    />
                  </div>
                </div>
              </div>

              {/* Filtered Results */}
              <div className="card-gold rounded-xl p-6">
                <h3 className="text-yellow-100 font-bold text-lg mb-4 text-center">Filtered Results</h3>
                <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
                  {filteredResults.map((r, i) => (
                    <div key={i} className="bg-yellow-900/50 rounded-lg p-3 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="text-yellow-100 font-bold">{r.time}</div>
                        <div className="text-yellow-200/80 text-xs">{r.date}</div>
                      </div>
                      <div className="text-yellow-100 font-bold text-sm">
                        {r.origin} → {r.destination}
                      </div>
                      <div className="text-yellow-100 font-bold">3500/-</div>
                      <button
                        onClick={() => handleBook(r.time)}
                        className="bg-gray-200 text-black px-3 py-1 rounded text-xs font-bold hover:bg-white transition"
                      >
                        Book Now
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedTime && !showModal && (
        <div className="mt-8 text-center">
          <div className="card-gold rounded-xl p-4 inline-block">
            <span className="text-yellow-100">Selected: {selectedTime} - {origin} → {destination}</span>
            <button
              onClick={() => { setSelectedTime(null); setShowModal(true); }}
              className="ml-4 text-black bg-gray-200 px-4 py-1 rounded text-sm font-bold"
            >
              Change
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Booking;
