import React from 'react';
import { useFilter } from './FilterContext';

// Define the required prop for the logout function
interface NavbarProps {
  onLogout: () => void;
}

// Update the component signature to accept the onLogout prop
const Navbar: React.FC<NavbarProps> = ({ onLogout }) => {
  const { liveSearchQuery, setLiveSearchQuery } = useFilter();

  return (
    <header className="fixed top-0 left-0 w-full bg-gray-50 shadow-md z-50">
      {/* Desktop/Tablet Navbar */}
      <div className="hidden sm:flex max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 items-center justify-between">
        {/* Branding */}
        <h1 className="text-2xl font-extrabold text-blue-700 cursor-pointer flex-shrink-0">
          G-Store
        </h1>

        {/* Search input (Center) */}
        <div className="flex-1 flex justify-center mx-6">
          <input
            type="text"
            className="border-2 border-gray-300 rounded-full px-4 py-2 w-3/5 text-sm focus:border-blue-500 focus:ring-0 transition duration-200"
            placeholder="Search instantly..."
            value={liveSearchQuery}
            onChange={(e) => setLiveSearchQuery(e.target.value)}
          />
        </div>
        
        {/* Logout Button (Right) */}
        <button
          onClick={onLogout}
          className="px-4 py-2 rounded-full text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition duration-200 shadow-md flex-shrink-0"
          aria-label="Logout"
        >
          Logout
        </button>
      </div>

      {/* Mobile Navbar */}
      <div className="sm:hidden flex items-center justify-between px-4 py-2 h-12">
        <h1 className="text-xl font-extrabold text-blue-700 cursor-pointer flex-shrink-0">
          G-Store
        </h1>
        <input
          type="text"
          className="border-2 border-gray-300 rounded-full px-3 py-1 w-2/5 text-xs focus:border-blue-500 focus:ring-0 transition duration-200"
          placeholder="Search..."
          value={liveSearchQuery}
          onChange={(e) => setLiveSearchQuery(e.target.value)}
        />
        <button
          onClick={onLogout}
          className="px-2 py-1 rounded-full text-xs font-medium text-white bg-red-600 hover:bg-red-700 transition duration-200 flex-shrink-0"
          aria-label="Logout"
        >
          Out
        </button>
      </div>
    </header>
  );
};

export default Navbar;
