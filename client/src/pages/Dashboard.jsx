import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, CheckCircle, XCircle, Plus, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

const StatusBadge = ({ status }) => {
  const map = { CONFIRMED: 'badge-confirmed', PENDING: 'badge-pending', CANCELLED: 'badge-cancelled', COMPLETED: 'badge-completed' };
  return <span className={map[status] || 'badge-pending'}>{status}</span>;
};

export default function Dashboard() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/appointments/my').then((r) => setAppointments(r.data.appointments)).finally(() => setLoading(false));
  }, []);

  const upcoming = appointments.filter((a) => a.status === 'CONFIRMED' || a.status === 'PENDING');
  const past = appointments.filter((a) => a.status === 'COMPLETED' || a.status === 'CANCELLED');

  const stats = [
    { label: 'Total Bookings', value: appointments.length, icon: CalendarDays, color: 'from-blue-500 to-blue-600' },
    { label: 'Upcoming',       value: upcoming.length,     icon: Clock,        color: 'from-green-500 to-emerald-600' },
    { label: 'Completed',      value: past.filter((a) => a.status === 'COMPLETED').length, icon: CheckCircle, color: 'from-purple-500 to-purple-600' },
    { label: 'Cancelled',      value: past.filter((a) => a.status === 'CANCELLED').length, icon: XCircle,     color: 'from-red-400 to-red-500' },
  ];

  return (
    <motion.div variants={stagger} initial="hidden" animate="show">
      {/* header — sits on top of the gradient banner from Layout */}
      <motion.div variants={fadeUp} className="flex items-end justify-between mb-8 pt-2">
        <div>
          <p className="text-white/70 text-sm font-medium">Good day,</p>
          <h1 className="text-3xl font-extrabold text-white">
            {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-white/60 text-sm mt-1">Here's what's happening with your appointments</p>
        </div>
        <Link to="/book" className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-primary-600 font-semibold rounded-xl shadow-lg hover:bg-primary-50 transition-colors">
          <Plus className="w-4 h-4" /> New Booking
        </Link>
      </motion.div>

      {/* stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <motion.div
            key={label}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className={`bg-gradient-to-br ${color} rounded-2xl p-5 text-white shadow-lg`}
          >
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-3">
              <Icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-3xl font-extrabold">{value}</p>
            <p className="text-white/80 text-sm mt-0.5">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* upcoming appointments */}
      <motion.div variants={fadeUp} className="card shadow-md">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Upcoming Appointments</h2>
            <p className="text-sm text-gray-400 mt-0.5">{upcoming.length} scheduled</p>
          </div>
          <Link to="/appointments" className="text-sm text-primary-600 font-semibold hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => <div key={i} className="h-16 bg-gray-100 rounded-xl animate-pulse" />)}
          </div>
        ) : upcoming.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CalendarDays className="w-10 h-10 text-primary-300" />
            </div>
            <p className="text-gray-500 mb-4 font-medium">No upcoming appointments</p>
            <Link to="/book" className="btn-primary"><Plus className="w-4 h-4" /> Book Now</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {upcoming.slice(0, 5).map((appt, i) => (
              <motion.div
                key={appt.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:border-primary-200 hover:shadow-sm transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold shadow-sm">
                    {appt.service.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{appt.service.name}</p>
                    <p className="text-sm text-gray-400">
                      {format(new Date(appt.slot.date), 'MMM d, yyyy')} · {appt.slot.startTime}–{appt.slot.endTime}
                    </p>
                  </div>
                </div>
                <StatusBadge status={appt.status} />
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
