import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { format, addDays } from 'date-fns';
import { ChevronLeft, ChevronRight, Clock, CheckCircle } from 'lucide-react';

const STEPS = ['Select Service', 'Choose Date & Time', 'Confirm'];

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

export default function BookAppointment() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(format(addDays(new Date(), 1), 'yyyy-MM-dd'));
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [slotsLoading, setSlotsLoading] = useState(false);

  useEffect(() => { api.get('/services').then((r) => setServices(r.data.services)); }, []);

  useEffect(() => {
    if (selectedService && selectedDate) {
      setSlotsLoading(true);
      setSelectedSlot(null);
      api.get(`/services/${selectedService.id}/slots?date=${selectedDate}`)
        .then((r) => setSlots(r.data.slots))
        .finally(() => setSlotsLoading(false));
    }
  }, [selectedService, selectedDate]);

  const goTo = (next) => { setDir(next > step ? 1 : -1); setStep(next); };

  const handleBook = async () => {
    setLoading(true);
    try {
      await api.post('/appointments', { serviceId: selectedService.id, slotId: selectedSlot.id, notes });
      toast.success('Appointment booked!');
      navigate('/appointments');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  const dateOptions = Array.from({ length: 10 }, (_, i) => {
    const d = addDays(new Date(), i + 1);
    return { value: format(d, 'yyyy-MM-dd'), label: format(d, 'EEE'), sub: format(d, 'MMM d') };
  });

  const categories = [...new Set(services.map((s) => s.category))];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      {/* page header */}
      <div className="mb-8 pt-2">
        <p className="text-white/70 text-sm font-medium">Schedule your</p>
        <h1 className="text-3xl font-extrabold text-white">New Appointment</h1>
        <p className="text-white/60 text-sm mt-1">Follow the steps below to book your slot</p>
      </div>

      <div className="max-w-2xl mx-auto">
        {/* stepper */}
        <div className="flex items-center mb-6 bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center flex-1 last:flex-none">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                i < step ? 'bg-primary-600 text-white' : i === step ? 'bg-primary-600 text-white ring-4 ring-primary-100' : 'bg-gray-100 text-gray-400'
              }`}>
                {i < step ? <CheckCircle className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`ml-2 text-xs font-semibold hidden sm:block ${i === step ? 'text-primary-600' : 'text-gray-400'}`}>{s}</span>
              {i < STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-3 rounded ${i < step ? 'bg-primary-600' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        {/* step content */}
        <div className="card shadow-md overflow-hidden" style={{ minHeight: 300 }}>
          <AnimatePresence custom={dir} mode="wait">
            <motion.div
              key={step}
              custom={dir}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              {/* step 1 */}
              {step === 0 && (
                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Select a Service</h2>
                  {categories.map((cat) => (
                    <div key={cat} className="mb-5">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">{cat}</p>
                      <div className="space-y-2">
                        {services.filter((s) => s.category === cat).map((s) => (
                          <motion.button
                            key={s.id}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => setSelectedService(s)}
                            className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                              selectedService?.id === s.id
                                ? 'border-primary-500 bg-primary-50 shadow-sm'
                                : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-bold text-gray-900">{s.name}</p>
                                <p className="text-sm text-gray-500 mt-0.5 line-clamp-1">{s.description}</p>
                              </div>
                              <div className="text-right ml-4 shrink-0">
                                <p className="font-bold text-primary-600">GH₵ {s.price}</p>
                                <p className="text-xs text-gray-400 flex items-center gap-1 justify-end mt-0.5">
                                  <Clock className="w-3 h-3" /> {s.duration} min
                                </p>
                              </div>
                            </div>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* step 2 */}
              {step === 1 && (
                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Choose Date & Time</h2>
                  <div className="mb-5">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Select Date</label>
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {dateOptions.map((d) => (
                        <motion.button
                          key={d.value}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setSelectedDate(d.value)}
                          className={`shrink-0 px-3 py-3 rounded-xl text-sm font-medium border-2 transition-all w-16 text-center ${
                            selectedDate === d.value
                              ? 'border-primary-500 bg-primary-600 text-white shadow-md'
                              : 'border-gray-200 text-gray-600 hover:border-primary-300 bg-white'
                          }`}
                        >
                          <p className="text-xs opacity-80">{d.label}</p>
                          <p className="font-bold text-sm mt-0.5">{d.sub.split(' ')[1]}</p>
                          <p className="text-xs opacity-70">{d.sub.split(' ')[0]}</p>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Available Time Slots</label>
                    {slotsLoading ? (
                      <div className="grid grid-cols-4 gap-2">
                        {[...Array(8)].map((_, i) => <div key={i} className="h-12 bg-gray-100 rounded-xl animate-pulse" />)}
                      </div>
                    ) : slots.length === 0 ? (
                      <div className="text-center py-8 text-gray-400">
                        <Clock className="w-10 h-10 mx-auto mb-2 text-gray-300" />
                        <p className="text-sm">No slots available for this date. Try another day.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                        {slots.map((slot) => (
                          <motion.button
                            key={slot.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setSelectedSlot(slot)}
                            className={`py-3 rounded-xl text-sm font-semibold border-2 transition-all ${
                              selectedSlot?.id === slot.id
                                ? 'border-primary-500 bg-primary-600 text-white shadow-md'
                                : 'border-gray-200 text-gray-700 hover:border-primary-300 bg-white'
                            }`}
                          >
                            {slot.startTime}
                          </motion.button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* step 3 */}
              {step === 2 && (
                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-4">Confirm Your Booking</h2>
                  <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl p-5 mb-5 border border-primary-100 space-y-3">
                    {[
                      { label: 'Service',  value: selectedService?.name },
                      { label: 'Date',     value: format(new Date(selectedDate + 'T12:00:00'), 'MMMM d, yyyy') },
                      { label: 'Time',     value: `${selectedSlot?.startTime} – ${selectedSlot?.endTime}` },
                      { label: 'Duration', value: `${selectedService?.duration} minutes` },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex justify-between text-sm">
                        <span className="text-gray-500">{label}</span>
                        <span className="font-semibold text-gray-900">{value}</span>
                      </div>
                    ))}
                    <div className="flex justify-between text-sm border-t border-primary-200 pt-3">
                      <span className="font-bold text-gray-700">Total</span>
                      <span className="font-extrabold text-primary-600 text-base">GH₵ {selectedService?.price}</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Notes (optional)</label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="input resize-none"
                      rows={3}
                      placeholder="Any special requests or information..."
                    />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* nav buttons */}
        <div className="flex justify-between mt-4">
          <button
            onClick={() => step === 0 ? navigate('/dashboard') : goTo(step - 1)}
            className="btn-secondary shadow-sm"
          >
            <ChevronLeft className="w-4 h-4" /> {step === 0 ? 'Cancel' : 'Back'}
          </button>
          {step < 2 ? (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => goTo(step + 1)}
              disabled={(step === 0 && !selectedService) || (step === 1 && !selectedSlot)}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            >
              Continue <ChevronRight className="w-4 h-4" />
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleBook}
              disabled={loading}
              className="btn-primary shadow-md"
            >
              {loading
                ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                : <><CheckCircle className="w-4 h-4" /> Confirm Booking</>
              }
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
