// client/src/components/Layout.tsx
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer"; // <--- CORRECT IMPORT ADDED

// Define the required prop for the logout function
interface LayoutProps {
    onLogout: () => void;
}

// Update the component signature
const Layout: React.FC<LayoutProps> = ({ onLogout }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Navbar - Pass the logout function here */}
      <Navbar onLogout={onLogout} /> 

      <div className="flex flex-1 pt-20">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 fixed top-20 bottom-12 left-0 bg-gray-50 border-r overflow-y-auto">
          <Sidebar />
        </aside>

        {/* Main content */}
        <main className="flex-1 ml-0 lg:ml-64 p-4 overflow-y-auto relative">
          <Outlet /> {/* This renders MainContent when on '/' */}
          
          {/* Mobile Sidebar */}
          <div className="lg:hidden">
            <Sidebar /> {/* Handles floating button + drawer */}
          </div>
        </main>
      </div>

      {/* Footer (Using your correct component path) */}
      {/* Note: Your Footer component defines the styling inside itself, 
         so we render the component directly. */}
      <Footer /> 
    </div>
  );
};

export default Layout;