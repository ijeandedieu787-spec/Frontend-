import React, { useState, useEffect } from 'react';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Dashboard from './components/Dashboard/Dashboard';

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [showLogin, setShowLogin] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    
    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
  };

  const handleRegister = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setToken(null);
  };

  if (user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-white">
      {showLogin ? (
        <div>
          <Login onLogin={handleLogin} />
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <button 
                onClick={() => setShowLogin(false)}
                className="text-primary-600 hover:text-primary-700 font-medium underline"
              >
                Register here
              </button>
            </p>
          </div>
        </div>
      ) : (
        <div>
          <Register onRegister={handleRegister} />
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account?{' '}
              <button 
                onClick={() => setShowLogin(true)}
                className="text-primary-600 hover:text-primary-700 font-medium underline"
              >
                Login here
              </button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
