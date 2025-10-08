// client/src/App.tsx
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { FilterProvider } from "./components/FilterContext";
import Layout from "./components/Layout";
import MainContent from "./components/MainContent";
import Login from "./components/Login"; 

const App = () => {
  // Check localStorage for a token on load to see if a session exists.
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('userToken')
  );

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    setIsLoggedIn(false);
  };
  
  const ProtectedLayout = () => <Layout onLogout={handleLogout} />;

  return (
    <Router>
      {/* CORRECT: FilterProvider wraps the Routes */}
      <FilterProvider> 
        <Routes>
          {/* 1. Login Route: Always available at /login */}
          <Route path="/login" element={<Login setLoggedIn={setIsLoggedIn} />} />

          {/* 2. Protected Routes: Handles everything else, including '/' */}
          <Route 
            path="/*" 
            element={isLoggedIn ? <ProtectedLayout /> : <Navigate to="/login" replace />}
          >
            {/* The index route (which is '/') renders the Main Content */}
            <Route index element={<MainContent />} />
          </Route>
        </Routes>
      </FilterProvider>
    </Router>
  );
};

export default App;