import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, CalendarDays, Briefcase, Users, LogOut } from 'lucide-react';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = () => { logout(); navigate('/'); };

  const link = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium transition-all text-sm ${
      isActive
        ? 'bg-white/25 text-white shadow-sm backdrop-blur-sm'
        : 'text-white/65 hover:bg-white/15 hover:text-white'
    }`;

  return (
    <div className="min-h-screen flex">

      {/* ── SIDEBAR ── */}
      <aside className="w-64 relative flex flex-col overflow-hidden shrink-0">
        {/* background image */}
        <img
          src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/92 via-primary-800/90 to-indigo-900/95" />

        <div className="relative z-10 flex flex-col h-full">
          {/* logo */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center shadow-lg backdrop-blur-sm">
                <CalendarDays className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold text-white">BookEase</span>
                <p className="text-xs text-white/45 leading-none">Admin Panel</p>
              </div>
            </div>
          </div>

          {/* nav links */}
          <nav className="flex-1 p-4 space-y-1">
            <p className="text-white/35 text-xs font-bold uppercase tracking-widest px-4 mb-3">Main Menu</p>
            <NavLink to="/admin" end className={link}><LayoutDashboard className="w-4 h-4" /> Dashboard</NavLink>
            <NavLink to="/admin/appointments" className={link}><CalendarDays className="w-4 h-4" /> Appointments</NavLink>
            <NavLink to="/admin/services" className={link}><Briefcase className="w-4 h-4" /> Services</NavLink>
            <NavLink to="/admin/users" className={link}><Users className="w-4 h-4" /> Users</NavLink>
          </nav>

          {/* user footer */}
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3 mb-3 px-2">
              <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-sm shadow">
                {user?.name?.[0]}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{user?.name}</p>
                <p className="text-xs text-white/45">Administrator</p>
              </div>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-2 w-full px-4 py-2 text-sm text-white/55 hover:text-white hover:bg-white/10 rounded-xl transition-colors font-medium">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </aside>

      {/* ── MAIN AREA ── */}
      <div className="flex-1 flex flex-col overflow-auto">
        {/* top image banner */}
        <div className="relative h-44 overflow-hidden shrink-0">
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=80"
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 via-indigo-800/70 to-blue-900/80" />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* page content pulled up over banner */}
        <main className="px-8 pb-10 -mt-28 relative z-10 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
