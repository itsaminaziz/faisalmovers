import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faMapMarkerAlt,
  faBuilding,
  faPhone,
  faChevronRight,
  faLandmark,
} from '@fortawesome/free-solid-svg-icons';

const cities = [
  { name: 'Islamabad', terminals: 3 },
  { name: 'Karachi', terminals: 1 },
  { name: 'Lahore', terminals: 4 },
  { name: 'Faisalabad', terminals: 1 },
  { name: 'Sargodha', terminals: 5 },
  { name: 'Multan', terminals: 3 },
  { name: 'Sawat', terminals: 2 },
];

const cityDetails: Record<string, { address: string; phone: string; routes: string[] }> = {
  Islamabad: {
    address: 'Plot # 22, Sector H-9, Islamabad',
    phone: '+92-51-111-22-9999',
    routes: ['Lahore', 'Karachi', 'Peshawar', 'Multan', 'Quetta', 'Sawat'],
  },
  Karachi: {
    address: 'DHA Phase 8, Karachi',
    phone: '+92-21-111-22-9999',
    routes: ['Lahore', 'Islamabad', 'Multan', 'Quetta', 'Hyderabad'],
  },
  Lahore: {
    address: 'Gulberg III, Lahore',
    phone: '+92-42-111-22-9999',
    routes: ['Islamabad', 'Karachi', 'Multan', 'Faisalabad', 'Sargodha'],
  },
  Faisalabad: {
    address: 'Satiana Road, Faisalabad',
    phone: '+92-41-111-22-9999',
    routes: ['Lahore', 'Islamabad', 'Multan', 'Sargodha', 'Karachi'],
  },
  Sargodha: {
    address: 'Faisal Road, Sargodha',
    phone: '+92-48-111-22-9999',
    routes: ['Lahore', 'Islamabad', 'Faisalabad', 'Multan', 'Sawat'],
  },
  Multan: {
    address: 'Multan Bypass, Multan',
    phone: '+92-61-111-22-9999',
    routes: ['Lahore', 'Islamabad', 'Karachi', 'Faisalabad', 'Bahawalpur'],
  },
  Sawat: {
    address: 'Mingora, Swat Valley',
    phone: '+92-946-111-22-9999',
    routes: ['Islamabad', 'Peshawar', 'Lahore', 'Mardan'],
  },
};

// Map pin positions on our simplified world map
const pinLocations: { x: number; y: number; label: string }[] = [
  { x: 280, y: 220, label: 'PK Hub' }, // Pakistan (center-ish for the big hub)
  { x: 250, y: 200, label: 'ISB' },
  { x: 260, y: 240, label: 'LHR' },
  { x: 240, y: 280, label: 'KHI' },
  { x: 150, y: 140, label: 'NA' }, // North America
  { x: 120, y: 110, label: 'NA' },
  { x: 170, y: 240, label: 'SA' }, // South America
  { x: 340, y: 130, label: 'EU' }, // Europe
  { x: 360, y: 180, label: 'EU' },
  { x: 370, y: 230, label: 'AF' }, // Africa
  { x: 450, y: 120, label: 'AS' }, // Asia East
  { x: 480, y: 150, label: 'AS' },
  { x: 440, y: 190, label: 'SE' }, // SE Asia
  { x: 510, y: 240, label: 'AU' }, // Australia
  { x: 300, y: 360, label: 'AN' }, // Antarctica
];

const Cities: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState('Islamabad');

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-gold mb-3">OUR CITIES & TERMINALS</h1>
          <div className="w-24 h-1 gold-gradient mx-auto rounded-full" />
          <p className="text-gray-400 mt-4">Serving 50+ cities across Pakistan with world-class terminals</p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* City List */}
          <div className="card-elevated rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-gold mb-5 text-center">Choose City</h2>
            <div className="space-y-3">
              {cities.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedCity(c.name)}
                  className={`w-full flex justify-between items-center px-5 py-4 rounded-xl transition font-semibold text-lg ${
                    selectedCity === c.name
                      ? 'bg-gradient-to-r from-yellow-800 to-yellow-900 text-yellow-100 shadow-lg'
                      : 'bg-gray-800 text-gray-200 hover:bg-gray-700'
                  }`}
                >
                  <span className="flex items-center gap-3">
                      <FontAwesomeIcon icon={faMapMarkerAlt} className="text-2xl text-gold" />
                      <span>{c.name}</span>
                    </span>
                  <span className="flex items-center gap-3">
                    <span className="text-sm bg-black/40 px-3 py-1 rounded-full">
                      {c.terminals} Terminals
                    </span>
                    <span className="text-gold text-2xl">
                      <FontAwesomeIcon icon={faChevronRight} />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* World Map */}
          <div className="lg:col-span-2 card-elevated rounded-2xl p-6 world-map-bg">
            <h2 className="text-2xl font-bold text-gold mb-4 text-center">Global Network</h2>
            <div className="relative rounded-xl overflow-hidden h-[420px] bg-gradient-to-b from-slate-900 via-blue-950 to-black border border-blue-900/50">
              {/* Stylized world map using SVG */}
              <svg viewBox="0 0 600 400" className="w-full h-full">
                <defs>
                  <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#051020" stopOpacity="0.3" />
                  </radialGradient>
                </defs>

                <rect width="600" height="400" fill="url(#mapGlow)" />

                {/* Lat / Long grid */}
                <g stroke="#1e3a5f" strokeWidth="0.3" opacity="0.4">
                  {[50, 100, 150, 200, 250, 300, 350].map((y) => (
                    <line key={`h-${y}`} x1="0" y1={y} x2="600" y2={y} />
                  ))}
                  {[60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => (
                    <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="400" />
                  ))}
                </g>

                {/* Continents - simplified shapes */}
                <g fill="#1a3a5f" stroke="#3b6b9b" strokeWidth="0.5" opacity="0.85">
                  {/* North America */}
                  <path d="M 60 60 L 120 55 L 170 70 L 185 110 L 180 160 L 150 180 L 120 170 L 95 155 L 75 130 L 55 100 Z" />
                  {/* Central America */}
                  <path d="M 150 180 L 180 185 L 190 210 L 175 215 L 155 200 Z" />
                  {/* South America */}
                  <path d="M 170 215 L 210 220 L 220 260 L 215 310 L 195 345 L 180 335 L 170 290 L 165 250 Z" />
                  {/* Greenland */}
                  <circle cx="230" cy="45" r="25" />
                  {/* Europe */}
                  <path d="M 290 60 L 345 55 L 360 85 L 355 115 L 320 125 L 295 110 L 285 85 Z" />
                  {/* Africa */}
                  <path d="M 295 130 L 355 130 L 370 175 L 375 220 L 355 275 L 325 295 L 310 260 L 300 210 L 285 170 Z" />
                  {/* Middle East */}
                  <path d="M 365 100 L 405 95 L 415 120 L 405 145 L 375 140 L 365 120 Z" />
                  {/* Asia */}
                  <path d="M 360 55 L 490 50 L 530 75 L 540 115 L 520 155 L 470 165 L 420 155 L 395 130 L 375 100 Z" />
                  {/* India */}
                  <path d="M 370 125 L 410 125 L 420 155 L 405 180 L 385 175 L 375 150 Z" />
                  {/* SE Asia */}
                  <path d="M 455 165 L 500 165 L 510 195 L 490 215 L 465 205 L 455 185 Z" />
                  {/* Indonesia */}
                  <path d="M 485 215 L 530 215 L 535 235 L 490 240 Z" />
                  {/* Japan */}
                  <path d="M 535 65 L 550 60 L 555 85 L 545 95 L 530 85 Z" />
                  {/* Australia */}
                  <path d="M 470 245 L 540 240 L 555 270 L 535 295 L 480 290 L 465 265 Z" />
                  {/* New Zealand */}
                  <circle cx="565" cy="305" r="8" />
                </g>

                {/* Pakistan - main hub with pulsing */}
                <g>
                  <circle cx="390" cy="150" r="20" fill="#ef4444" opacity="0.2">
                    <animate attributeName="r" values="15;28;15" dur="2.5s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.3;0;0.3" dur="2.5s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="390" cy="150" r="7" fill="#ef4444" />
                  <circle cx="390" cy="150" r="3" fill="white" />
                  <text x="390" y="175" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="bold">PAKISTAN</text>
                </g>

                {/* Other red pins */}
                {pinLocations.map((p, i) => {
                  if (p.label === 'PK Hub' || p.label === 'ISB' || p.label === 'LHR' || p.label === 'KHI') return null;
                  return (
                    <g key={i}>
                      <circle cx={p.x} cy={p.y} r="5" fill="#ef4444" />
                      <circle cx={p.x} cy={p.y} r="2" fill="white" />
                    </g>
                  );
                })}

                {/* Connecting lines from Pakistan */}
                <g stroke="#fbbf24" strokeWidth="0.8" fill="none" opacity="0.5" strokeDasharray="3,3">
                  {[
                    [150, 110], [120, 70], [185, 260],
                    [330, 80], [340, 210],
                    [455, 65], [535, 90], [500, 200],
                    [510, 270], [565, 305],
                  ].map(([x, y], i) => (
                    <line key={i} x1="390" y1="150" x2={x} y2={y} />
                  ))}
                </g>

                {/* Antarctica strip */}
                <rect x="40" y="370" width="520" height="15" fill="#1e3a5f" opacity="0.5" />
                <circle cx="300" cy="377" r="4" fill="#ef4444" />
              </svg>
            </div>

            {/* Selected City Detail */}
            <div className="mt-5 p-5 bg-black/50 rounded-xl border border-yellow-900/60">
              <h3 className="text-gold font-black text-2xl mb-3 flex items-center gap-2">
                <FontAwesomeIcon icon={faMapMarkerAlt} />
                <span>{selectedCity}</span>
              </h3>
              <p className="text-gray-300 text-sm mb-2">
                <FontAwesomeIcon icon={faBuilding} className="mr-2 text-gold" />
                {cityDetails[selectedCity].address}
              </p>
              <p className="text-gray-300 text-sm mb-3">
                <FontAwesomeIcon icon={faPhone} className="mr-2 text-gold" />
                {cityDetails[selectedCity].phone}
              </p>
              <div className="text-sm text-gray-400">
                <span className="text-gold font-bold">Popular Routes: </span>
                {cityDetails[selectedCity].routes.join(' • ')}
              </div>
            </div>
          </div>
        </div>

        {/* Terminals Grid */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {cities.map((c) => (
            <div
              key={c.name}
              className="card-gold rounded-lg p-4 text-center cursor-pointer hover:scale-105 transition"
              onClick={() => setSelectedCity(c.name)}
            >
              <div className="text-4xl mb-2">
                <FontAwesomeIcon icon={faLandmark} />
              </div>
              <div className="text-gold font-bold text-sm">{c.name}</div>
              <div className="text-gray-400 text-xs mt-1">{c.terminals} Terminals</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cities;
