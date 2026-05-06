import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CalendarDays, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLink = 'text-gray-600 hover:text-primary-600 font-medium transition-colors';
  const activeLink = 'text-primary-600 font-semibold';

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <CalendarDays className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">BookEase</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? activeLink : navLink}>Dashboard</NavLink>
            <NavLink to="/book" className={({ isActive }) => isActive ? activeLink : navLink}>Book</NavLink>
            <NavLink to="/appointments" className={({ isActive }) => isActive ? activeLink : navLink}>My Appointments</NavLink>
            {user?.role === 'ADMIN' && (
              <NavLink to="/admin" className={({ isActive }) => isActive ? activeLink : navLink}>Admin</NavLink>
            )}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <span className="text-sm text-gray-500">Hi, {user?.name?.split(' ')[0]}</span>
            <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-red-600 transition-colors font-medium">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>

          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4 space-y-3 pt-3">
          <NavLink to="/dashboard" onClick={() => setOpen(false)} className="block text-gray-600 font-medium">Dashboard</NavLink>
          <NavLink to="/book" onClick={() => setOpen(false)} className="block text-gray-600 font-medium">Book</NavLink>
          <NavLink to="/appointments" onClick={() => setOpen(false)} className="block text-gray-600 font-medium">My Appointments</NavLink>
          {user?.role === 'ADMIN' && <NavLink to="/admin" onClick={() => setOpen(false)} className="block text-gray-600 font-medium">Admin</NavLink>}
          <button onClick={handleLogout} className="block text-red-600 font-medium">Logout</button>
        </div>
      )}
    </nav>
  );
}
