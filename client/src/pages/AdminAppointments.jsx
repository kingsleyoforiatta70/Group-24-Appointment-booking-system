import { useEffect, useState } from 'react';
import api from '../lib/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { Search, Filter } from 'lucide-react';

const StatusBadge = ({ status }) => {
  const map = { CONFIRMED: 'badge-confirmed', PENDING: 'badge-pending', CANCELLED: 'badge-cancelled', COMPLETED: 'badge-completed' };
  return <span className={map[status] || 'badge-pending'}>{status}</span>;
};

const STATUS_OPTIONS = ['CONFIRMED', 'PENDING', 'COMPLETED', 'CANCELLED'];

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [search, setSearch] = useState('');

  const fetchAppointments = (status = '') => {
    setLoading(true);
    api.get(`/admin/appointments${status ? `?status=${status}` : ''}`)
      .then((r) => setAppointments(r.data.appointments))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchAppointments(filter); }, [filter]);

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/admin/appointments/${id}/status`, { status });
      toast.success('Status updated');
      fetchAppointments(filter);
    } catch {
      toast.error('Failed to update status');
    }
  };

  const filtered = search
    ? appointments.filter((a) =>
        a.user.name.toLowerCase().includes(search.toLowerCase()) ||
        a.user.email.toLowerCase().includes(search.toLowerCase()) ||
        a.service.name.toLowerCase().includes(search.toLowerCase()))
    : appointments;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Appointments</h1>
        <p className="text-gray-500 mt-1">Manage all client bookings</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} className="input pl-9" placeholder="Search by client or service..." />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="input w-auto">
            <option value="">All Statuses</option>
            {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="h-16 bg-white rounded-2xl border animate-pulse" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="card text-center py-14 text-gray-400">No appointments found</div>
      ) : (
        <div className="card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr className="text-left text-gray-500">
                  <th className="px-6 py-4 font-medium">Client</th>
                  <th className="px-6 py-4 font-medium">Service</th>
                  <th className="px-6 py-4 font-medium">Date & Time</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((a) => (
                  <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900">{a.user.name}</p>
                      <p className="text-xs text-gray-400">{a.user.email}</p>
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      <p>{a.service.name}</p>
                      <p className="text-xs text-gray-400">GH₵ {a.service.price}</p>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      <p>{format(new Date(a.slot.date), 'MMM d, yyyy')}</p>
                      <p className="text-xs text-gray-400">{a.slot.startTime} – {a.slot.endTime}</p>
                    </td>
                    <td className="px-6 py-4"><StatusBadge status={a.status} /></td>
                    <td className="px-6 py-4">
                      <select
                        value={a.status}
                        onChange={(e) => handleStatusChange(a.id, e.target.value)}
                        className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-primary-500"
                      >
                        {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
