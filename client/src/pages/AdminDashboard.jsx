import { useEffect, useState } from 'react';
import api from '../lib/api';
import { motion } from 'framer-motion';
import { Users, CalendarDays, CheckCircle, XCircle, Briefcase, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';

const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };
const stagger = { show: { transition: { staggerChildren: 0.08 } } };

const StatusBadge = ({ status }) => {
  const map = { CONFIRMED: 'badge-confirmed', PENDING: 'badge-pending', CANCELLED: 'badge-cancelled', COMPLETED: 'badge-completed' };
  return <span className={map[status] || 'badge-pending'}>{status}</span>;
};

const STAT_CONFIG = [
  { key: 'totalUsers',              label: 'Total Clients',  icon: Users,        color: 'from-blue-500 to-blue-600' },
  { key: 'totalAppointments',       label: 'Total Bookings', icon: CalendarDays, color: 'from-indigo-500 to-indigo-600' },
  { key: 'confirmedAppointments',   label: 'Confirmed',      icon: CheckCircle,  color: 'from-green-500 to-emerald-600' },
  { key: 'cancelledAppointments',   label: 'Cancelled',      icon: XCircle,      color: 'from-red-400 to-red-500' },
  { key: 'completedAppointments',   label: 'Completed',      icon: TrendingUp,   color: 'from-purple-500 to-purple-600' },
  { key: 'totalServices',           label: 'Active Services',icon: Briefcase,    color: 'from-orange-400 to-orange-500' },
];

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats').then((r) => setData(r.data)).finally(() => setLoading(false));
  }, []);

  return (
    <motion.div variants={stagger} initial="hidden" animate="show">
      {/* header */}
      <motion.div variants={fadeUp} className="mb-8 pt-2">
        <p className="text-white/70 text-sm font-medium">Overview</p>
        <h1 className="text-3xl font-extrabold text-white">Admin Dashboard</h1>
        <p className="text-white/60 text-sm mt-1">BookEase platform activity at a glance</p>
      </motion.div>

      {/* stat cards */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {[...Array(6)].map((_, i) => <div key={i} className="h-28 bg-white rounded-2xl border animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {STAT_CONFIG.map(({ key, label, icon: Icon, color }) => (
            <motion.div
              key={key}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className={`bg-gradient-to-br ${color} rounded-2xl p-5 text-white shadow-lg`}
            >
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mb-3">
                <Icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-3xl font-extrabold">{data?.stats[key] ?? 0}</p>
              <p className="text-white/80 text-sm mt-0.5">{label}</p>
            </motion.div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* status breakdown */}
        {data && data.stats.totalAppointments > 0 && (
          <motion.div variants={fadeUp} className="card shadow-md">
            <h2 className="text-lg font-bold text-gray-900 mb-5">Booking Status Breakdown</h2>
            <div className="space-y-4">
              {[
                { label: 'Confirmed', value: data.stats.confirmedAppointments, color: 'bg-gradient-to-r from-green-400 to-emerald-500' },
                { label: 'Completed', value: data.stats.completedAppointments, color: 'bg-gradient-to-r from-blue-400 to-blue-500' },
                { label: 'Cancelled', value: data.stats.cancelledAppointments, color: 'bg-gradient-to-r from-red-400 to-red-500' },
              ].map(({ label, value, color }) => {
                const pct = Math.round((value / data.stats.totalAppointments) * 100);
                return (
                  <div key={label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-gray-700 font-semibold">{label}</span>
                      <span className="text-gray-400">{value} ({pct}%)</span>
                    </div>
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                        className={`h-full ${color} rounded-full`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* recent bookings */}
        <motion.div variants={fadeUp} className="card shadow-md">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Bookings</h2>
          {!data || data.recentAppointments.length === 0 ? (
            <p className="text-gray-400 text-sm py-6 text-center">No bookings yet</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-400 border-b border-gray-100">
                    <th className="pb-3 font-semibold">Client</th>
                    <th className="pb-3 font-semibold">Service</th>
                    <th className="pb-3 font-semibold">Date</th>
                    <th className="pb-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {data.recentAppointments.map((a) => (
                    <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-gradient-to-br from-primary-400 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                            {a.user.name[0]}
                          </div>
                          <span className="font-medium text-gray-900">{a.user.name}</span>
                        </div>
                      </td>
                      <td className="py-3 text-gray-600">{a.service.name}</td>
                      <td className="py-3 text-gray-400">{format(new Date(a.slot.date), 'MMM d')} · {a.slot.startTime}</td>
                      <td className="py-3"><StatusBadge status={a.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
