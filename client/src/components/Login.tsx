// client/src/components/Login.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Define the props for the Login component
interface LoginProps {
  setLoggedIn: (status: boolean) => void;
}

const Login: React.FC<LoginProps> = ({ setLoggedIn }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // API call to your Express backend (Vite proxy handles the redirection to port 5000)
      const response = await fetch('/api/auth/login', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();
      
      if (response.ok && data.success) {
        // SUCCESS: Store the mock token for session tracking
        localStorage.setItem('userToken', data.token);
        
        // Update the parent state to show the main content
        setLoggedIn(true); 
        
        // Navigate to the main application route
        navigate('/'); 

      } else {
        // FAILURE: Server returned 401 or success: false
        setError(data.message || 'Authentication failed. Please check your credentials.');
      }
    } catch (err) {
      // NETWORK/FETCH ERROR (Server might not be running)
      console.error('Login network error:', err);
      setError('Connection Error: Could not reach the G-Store server. Is the backend running?');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Welcome to G-Store</h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          Please log in to continue shopping. 🛍️
          <br/>
          <span className="font-semibold text-gray-700">Exam Test Credentials: testuser / mypass</span>
        </p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-black focus:border-black transition duration-150"
              required
              disabled={isLoading}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-black focus:border-black transition duration-150"
              required
              disabled={isLoading}
            />
          </div>

          {error && (
            <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            className={`w-full py-3 px-4 rounded-lg text-white font-semibold transition duration-200 ${
              isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-black hover:bg-gray-800'
            }`}
            disabled={isLoading}
          >
            {isLoading ? 'Authenticating...' : 'Log In to G-Store'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          <a href="#" className="text-black hover:underline" onClick={(e) => e.preventDefault()}>
            Need an account? Register Here.
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;