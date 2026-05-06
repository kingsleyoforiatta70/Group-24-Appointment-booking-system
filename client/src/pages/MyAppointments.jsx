import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../lib/api';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { CalendarDays, Clock, Plus, X, RefreshCw } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };
const stagger = { show: { transition: { staggerChildren: 0.08 } } };

const StatusBadge = ({ status }) => {
  const map = { CONFIRMED: 'badge-confirmed', PENDING: 'badge-pending', CANCELLED: 'badge-cancelled', COMPLETED: 'badge-completed' };
  return <span className={map[status]}>{status}</span>;
};

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [cancellingId, setCancellingId] = useState(null);

  const fetchAppointments = () => {
    setLoading(true);
    api.get('/appointments/my').then((r) => setAppointments(r.data.appointments)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchAppointments(); }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
    setCancellingId(id);
    try {
      await api.patch(`/appointments/${id}/cancel`);
      toast.success('Appointment cancelled');
      fetchAppointments();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    } finally {
      setCancellingId(null);
    }
  };

  const filtered = filter === 'all' ? appointments : appointments.filter((a) => a.status === filter);

  const tabs = [
    { value: 'all',       label: 'All' },
    { value: 'CONFIRMED', label: 'Confirmed' },
    { value: 'PENDING',   label: 'Pending' },
    { value: 'COMPLETED', label: 'Completed' },
    { value: 'CANCELLED', label: 'Cancelled' },
  ];

  return (
    <motion.div variants={stagger} initial="hidden" animate="show">
      {/* page header on gradient */}
      <motion.div variants={fadeUp} className="flex items-end justify-between mb-8 pt-2">
        <div>
          <p className="text-white/70 text-sm font-medium">Manage your</p>
          <h1 className="text-3xl font-extrabold text-white">Appointments</h1>
          <p className="text-white/60 text-sm mt-1">{appointments.length} total bookings</p>
        </div>
        <Link to="/book" className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-primary-600 font-semibold rounded-xl shadow-lg hover:bg-primary-50 transition-colors">
          <Plus className="w-4 h-4" /> New Booking
        </Link>
      </motion.div>

      {/* filter tabs */}
      <motion.div variants={fadeUp} className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.value}
            onClick={() => setFilter(t.value)}
            className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-sm ${
              filter === t.value
                ? 'bg-primary-600 text-white shadow-primary-200'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-primary-300'
            }`}
          >
            {t.label}
            {` (${t.value === 'all' ? appointments.length : appointments.filter((a) => a.status === t.value).length})`}
          </button>
        ))}
      </motion.div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => <div key={i} className="h-28 bg-white rounded-2xl border border-gray-100 animate-pulse" />)}
        </div>
      ) : filtered.length === 0 ? (
        <motion.div variants={fadeUp} className="card text-center py-14 shadow-md">
          <div className="w-20 h-20 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <CalendarDays className="w-10 h-10 text-primary-300" />
          </div>
          <p className="text-gray-500 mb-4 font-medium">No appointments found</p>
          <Link to="/book" className="btn-primary"><Plus className="w-4 h-4" /> Book Now</Link>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {filtered.map((appt, i) => (
            <motion.div
              key={appt.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className="card hover:shadow-md transition-all border border-gray-100 hover:border-primary-100"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shrink-0 shadow-sm">
                    {appt.service.name[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-gray-900">{appt.service.name}</h3>
                      <StatusBadge status={appt.status} />
                    </div>
                    <p className="text-sm text-gray-500 flex items-center gap-1.5">
                      <CalendarDays className="w-3.5 h-3.5 text-primary-400" />
                      {format(new Date(appt.slot.date), 'MMMM d, yyyy')}
                    </p>
                    <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-primary-400" />
                      {appt.slot.startTime} – {appt.slot.endTime} · {appt.service.duration} min
                    </p>
                    {appt.notes && <p className="text-xs text-gray-400 mt-1 italic">"{appt.notes}"</p>}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-lg font-bold text-primary-600">GH₵ {appt.service.price}</span>
                  {(appt.status === 'CONFIRMED' || appt.status === 'PENDING') && (
                    <>
                      <Link to="/book" className="btn-secondary py-1.5 px-3 text-sm"><RefreshCw className="w-3.5 h-3.5" /> Reschedule</Link>
                      <button
                        onClick={() => handleCancel(appt.id)}
                        disabled={cancellingId === appt.id}
                        className="btn-danger py-1.5 px-3 text-sm"
                      >
                        <X className="w-3.5 h-3.5" /> Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
