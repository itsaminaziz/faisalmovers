import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Cities from './components/Cities';
import Booking from './components/Booking';
import SpecialBooking from './components/SpecialBooking';
import Contact from './components/Contact';
import Payment from './components/Payment';
import Career from './components/Career';
import Blogs from './components/Blogs';

type BookingDetails = {
  origin: string;
  destination: string;
  date: string;
  returnDate: string;
  price: string;
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);

  const goToPayment = (details: BookingDetails) => {
    setBookingDetails(details);
    setCurrentPage('payment');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'cities':
        return <Cities />;
      case 'booking':
        return <Booking goToPayment={goToPayment} />;
      case 'special':
        return <SpecialBooking goToPayment={goToPayment} />;
      case 'contact':
        return <Contact />;
      case 'career':
        return <Career />;
      case 'blogs':
        return <Blogs />;
      case 'payment':
        return <Payment details={bookingDetails} setCurrentPage={setCurrentPage} />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  );
}
