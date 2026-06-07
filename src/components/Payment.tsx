import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faLock } from '@fortawesome/free-solid-svg-icons';

interface PaymentProps {
  details: {
    origin: string;
    destination: string;
    date: string;
    returnDate: string;
    price: string;
  } | null;
  setCurrentPage: (page: string) => void;
}

const Payment: React.FC<PaymentProps> = ({ details, setCurrentPage }) => {
  const [cardNumber, setCardNumber] = useState('');
  const [expiryMonth, setExpiryMonth] = useState('');
  const [expiryYear, setExpiryYear] = useState('');
  const [cvv, setCvv] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [paid, setPaid] = useState(false);

  const booking = details || {
    origin: 'ISLAMABAD',
    destination: 'LAHORE',
    date: '2026-05-03',
    returnDate: '2026-05-06',
    price: '3500/-',
  };

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-gold mb-3">PAYMENT DETAILS</h1>
          <div className="w-24 h-1 gold-gradient mx-auto rounded-full" />
          <p className="text-gray-400 mt-4">Confirm your booking and complete the payment</p>
        </div>

        {paid ? (
          <div className="card-elevated rounded-2xl p-12 text-center max-w-2xl mx-auto">
            <div className="text-7xl mb-4"><FontAwesomeIcon icon={faCheckCircle} /></div>
            <h2 className="text-3xl font-black text-gold mb-3">PAYMENT SUCCESSFUL!</h2>
            <p className="text-gray-300 mb-6">
              Your ticket for {booking.origin} → {booking.destination} has been booked successfully.
              A confirmation email has been sent to your registered email address.
            </p>
            <div className="card-gold rounded-xl p-5 mb-6 text-left max-w-md mx-auto">
              <div className="flex justify-between mb-2"><span className="text-yellow-100">Booking ID:</span><span className="font-bold text-yellow-200">FM-{Date.now().toString().slice(-8)}</span></div>
              <div className="flex justify-between mb-2"><span className="text-yellow-100">Route:</span><span className="font-bold text-yellow-200">{booking.origin} → {booking.destination}</span></div>
              <div className="flex justify-between mb-2"><span className="text-yellow-100">Date:</span><span className="font-bold text-yellow-200">{booking.date}</span></div>
              <div className="flex justify-between mb-2"><span className="text-yellow-100">Passenger:</span><span className="font-bold text-yellow-200">1 Adult</span></div>
              <div className="flex justify-between border-t border-yellow-900/60 pt-2 mt-2"><span className="text-yellow-100">Amount Paid:</span><span className="font-black text-yellow-200 text-lg">PKR {booking.price}</span></div>
            </div>
            <button
              onClick={() => { setPaid(false); setConfirmed(false); setCurrentPage('home'); }}
              className="btn-gold px-10 py-3 rounded-full font-bold tracking-wider"
            >
              BACK TO HOME
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Travel Details */}
            <div className="card-gold rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-yellow-100 mb-6 text-center">Travel Details</h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <label className="text-yellow-100 font-bold w-1/3 text-right">Origin</label>
                  <div className="w-2/3 bg-yellow-900/80 text-yellow-100 px-4 py-2 rounded-lg text-center font-bold">
                    {booking.origin.toUpperCase()}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <label className="text-yellow-100 font-bold w-1/3 text-right">Destination</label>
                  <div className="w-2/3 bg-yellow-900/80 text-yellow-100 px-4 py-2 rounded-lg text-center font-bold">
                    {booking.destination.toUpperCase()}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <label className="text-yellow-100 font-bold w-1/3 text-right">Date</label>
                  <div className="w-2/3 bg-yellow-900/80 text-yellow-100 px-4 py-2 rounded-lg text-center font-bold">
                    {booking.date}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <label className="text-yellow-100 font-bold w-1/3 text-right">Return Date</label>
                  <div className="w-2/3 bg-yellow-900/80 text-yellow-100 px-4 py-2 rounded-lg text-center font-bold">
                    {booking.returnDate}
                  </div>
                </div>

                <div className="pt-6">
                  <div className="bg-yellow-100 text-yellow-900 px-4 py-3 rounded-lg text-center font-black text-xl">
                    PKR: 3500/- Only
                  </div>
                </div>

                <button
                  onClick={() => setConfirmed(true)}
                  className={`w-full py-3 rounded-lg font-black tracking-wider text-lg transition ${
                    confirmed
                      ? 'bg-green-800 text-white'
                      : 'bg-gray-300 text-yellow-900 hover:bg-white'
                  }`}
                >
                  {confirmed ? <><FontAwesomeIcon icon={faCheckCircle} className="mr-2" /> CONFIRMED</> : 'Confirm'}
                </button>
              </div>
            </div>

            {/* Payment Form */}
            <div className="card-elevated rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-gold mb-6 text-center">Payment Details</h2>

              <div className="space-y-5">
                <div>
                  <label className="text-gray-200 font-bold block mb-2">Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    maxLength={19}
                    className="w-full"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-200 font-bold block mb-2">Expiry date</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="MM"
                        value={expiryMonth}
                        onChange={(e) => setExpiryMonth(e.target.value)}
                        maxLength={2}
                      />
                      <input
                        type="text"
                        placeholder="YY"
                        value={expiryYear}
                        onChange={(e) => setExpiryYear(e.target.value)}
                        maxLength={2}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-gray-200 font-bold block mb-2">CV Code</label>
                    <input
                      type="password"
                      placeholder="•••"
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      maxLength={4}
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-200 font-bold block mb-2">Amount</label>
                  <div className="bg-gray-700 text-gray-200 px-4 py-2.5 rounded-lg text-center font-bold text-lg">
                    3500/-
                  </div>
                </div>

                <div className="flex justify-center pt-4">
                  <button
                    onClick={() => confirmed && cardNumber.length >= 10 && setPaid(true)}
                    disabled={!confirmed}
                    className={`px-12 py-3 rounded-lg font-black tracking-wider text-lg transition shadow-lg ${
                      confirmed
                        ? 'bg-green-700 text-white hover:bg-green-600 cursor-pointer'
                        : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    Pay
                  </button>
                </div>

                <div className="text-center text-xs text-gray-500 border-t border-gray-800 pt-4 mt-2">
                  <FontAwesomeIcon icon={faLock} className="mr-2" /> Secure Payment | SSL Encrypted | Verified by VISA/MasterCard
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment;
