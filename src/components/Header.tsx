import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header: React.FC = () => {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!isLoggedIn) return null;

  return (
    <header className="header-gradient text-white shadow-md fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold">Employee Insights Dashboard</h1>
          </div>
          <nav className="flex items-center space-x-4">
            <Link to="/list" className="hover:bg-blue-700 px-3 py-2 rounded transition-all duration-300">
              Employee List
            </Link>
            <button
              onClick={handleLogout}
              className="button-secondary px-3 py-2 rounded text-white"
            >
              Logout
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;