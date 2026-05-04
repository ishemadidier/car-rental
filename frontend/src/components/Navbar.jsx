import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/', label: 'Dashboard' },
    { path: '/cars', label: 'Cars' },
    { path: '/customers', label: 'Customers' },
    { path: '/rentals', label: 'Rentals' },
    { path: '/payments', label: 'Payments' },
    { path: '/reports', label: 'Reports' }
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-800 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link to="/" className="text-2xl font-bold">Car Rental</Link>
          <div className="hidden md:flex space-x-6">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`hover:text-blue-200 transition ${location.pathname === item.path ? 'border-b-2 border-white pb-1' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm">{user?.username} ({user?.role})</span>
            <button onClick={handleLogout} className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition">Logout</button>
          </div>
        </div>
        <div className="md:hidden flex flex-wrap space-x-4 pb-3 text-sm">
          {navItems.map(item => (
            <Link key={item.path} to={item.path} className={`hover:text-blue-200 ${location.pathname === item.path ? 'font-bold' : ''}`}>{item.label}</Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
