import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBus,
  faTicket,
  faBuilding,
  faPhone,
  faMapMarkerAlt,
  faWrench,
  faBullhorn,
  faLaptop,
  faUserTie,
  faBriefcase,
  faHospital,
  faPlane,
  faMoneyBillWave,
  faGraduationCap,
  faHome,
  faClock,
  faCheck,
} from '@fortawesome/free-solid-svg-icons';

const Career: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    experience: '',
    coverLetter: '',
  });
  const [applied, setApplied] = useState(false);

  const positions = [
    { title: 'Professional Driver', location: 'Nationwide', type: 'Full-time', salary: 'PKR 80,000+', icon: faBus },
    { title: 'Ticketing Officer', location: 'Islamabad / Lahore', type: 'Full-time', salary: 'PKR 45,000+', icon: faTicket },
    { title: 'Terminal Manager', location: 'Karachi', type: 'Full-time', salary: 'PKR 90,000+', icon: faBuilding },
    { title: 'Customer Support', location: 'Lahore', type: 'Shift-based', salary: 'PKR 35,000+', icon: faPhone },
    { title: 'Bus Mechanic', location: 'Islamabad', type: 'Full-time', salary: 'PKR 70,000+', icon: faWrench },
    { title: 'Marketing Officer', location: 'Islamabad', type: 'Full-time', salary: 'PKR 60,000+', icon: faBullhorn },
    { title: 'IT Administrator', location: 'Islamabad', type: 'Full-time', salary: 'PKR 85,000+', icon: faLaptop },
    { title: 'HR Manager', location: 'Lahore', type: 'Full-time', salary: 'PKR 110,000+', icon: faUserTie },
  ];

  const benefits = [
    { icon: faHospital, title: 'Health Insurance', text: 'Complete medical coverage for you & family' },
    { icon: faPlane, title: 'Travel Benefits', text: 'Free/discounted travel on our network' },
    { icon: faMoneyBillWave, title: 'Competitive Salary', text: 'Industry-leading pay & annual bonuses' },
    { icon: faGraduationCap, title: 'Training', text: 'Paid professional training & certifications' },
    { icon: faHome, title: 'Provident Fund', text: 'Gratuity & retirement benefits' },
    { icon: faClock, title: 'Paid Leaves', text: 'Annual, casual & sick leave policy' },
  ];

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setApplied(true);
    setTimeout(() => {
      setApplied(false);
      setFormData({ name: '', email: '', phone: '', position: '', experience: '', coverLetter: '' });
    }, 4000);
  };

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-gold mb-3">JOIN OUR TEAM</h1>
          <div className="w-24 h-1 gold-gradient mx-auto rounded-full" />
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Build your career with Pakistan's fastest-growing bus service. We're always looking for talented professionals.
          </p>
        </div>

        {/* Banner */}
        <div className="gold-gradient rounded-2xl p-8 md:p-12 text-black text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black mb-3">FAISAL MOVERS CAREERS</h2>
          <p className="text-lg font-semibold mb-6">Drive your future with us. Join a team of 5,000+ professionals.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {[
              ['5,000+', 'Employees'],
              ['50+', 'Cities'],
              ['500+', 'Buses'],
              ['35+', 'Years'],
            ].map(([num, label], i) => (
              <div key={i} className="bg-black/20 rounded-xl py-4">
                <div className="text-3xl font-black">{num}</div>
                <div className="font-bold text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Open Positions */}
        <div className="mb-12">
          <h2 className="text-3xl font-black text-gold mb-6 text-center">Open Positions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {positions.map((p, i) => (
              <div key={i} className="card-elevated rounded-xl p-5 hover:border-yellow-700 transition">
                <div className="text-4xl mb-3"><FontAwesomeIcon icon={p.icon} /></div>
                <h3 className="text-gold font-bold text-lg mb-2">{p.title}</h3>
                <div className="text-gray-400 text-sm space-y-1 mb-4">
                  <div><FontAwesomeIcon icon={faMapMarkerAlt} className="mr-2" /> {p.location}</div>
                  <div><FontAwesomeIcon icon={faBriefcase} className="mr-2" /> {p.type}</div>
                  <div><FontAwesomeIcon icon={faMoneyBillWave} className="mr-2" /> {p.salary}</div>
                </div>
                <button
                  onClick={() => setFormData({ ...formData, position: p.title })}
                  className="btn-gold w-full py-2 rounded-lg text-sm font-bold"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-12">
          <h2 className="text-3xl font-black text-gold mb-6 text-center">Why Work With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <div key={i} className="card-elevated rounded-xl p-6">
                <div className="text-5xl mb-3"><FontAwesomeIcon icon={b.icon} /></div>
                <h3 className="text-gold text-xl font-bold mb-2">{b.title}</h3>
                <p className="text-gray-400 text-sm">{b.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Application Form */}
        <div className="max-w-4xl mx-auto">
          <div className="card-gold rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-yellow-100 mb-6 text-center">
              {formData.position ? `Apply for: ${formData.position}` : 'Apply for a Position'}
            </h2>

            {applied && (
              <div className="bg-green-900/60 border border-green-600 text-green-200 p-4 rounded-lg mb-5 text-center">
                <FontAwesomeIcon icon={faCheck} className="mr-2" /> Application submitted! Our HR team will contact you within 72 hours.
              </div>
            )}

            <form onSubmit={handleApply} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-yellow-100 font-bold text-sm block mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-yellow-900/70 border-yellow-700 text-yellow-100"
                    required
                  />
                </div>
                <div>
                  <label className="text-yellow-100 font-bold text-sm block mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-yellow-900/70 border-yellow-700 text-yellow-100"
                    required
                  />
                </div>
                <div>
                  <label className="text-yellow-100 font-bold text-sm block mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-yellow-900/70 border-yellow-700 text-yellow-100"
                    required
                  />
                </div>
                <div>
                  <label className="text-yellow-100 font-bold text-sm block mb-2">Position</label>
                  <select
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="w-full bg-yellow-900/70 border-yellow-700 text-yellow-100"
                    required
                  >
                    <option value="">Select a position...</option>
                    {positions.map((p) => (
                      <option key={p.title} value={p.title}>{p.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-yellow-100 font-bold text-sm block mb-2">Experience (Years)</label>
                <input
                  type="text"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className="w-full bg-yellow-900/70 border-yellow-700 text-yellow-100"
                  placeholder="e.g. 5 years of relevant experience"
                />
              </div>

              <div>
                <label className="text-yellow-100 font-bold text-sm block mb-2">Cover Letter</label>
                <textarea
                  rows={5}
                  value={formData.coverLetter}
                  onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                  className="w-full bg-yellow-900/70 border-yellow-700 text-yellow-100 resize-none"
                  placeholder="Tell us why you're interested in joining Faisal Movers..."
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="btn-gold w-full py-3 rounded-lg font-black tracking-widest text-lg"
                >
                  SUBMIT APPLICATION
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
