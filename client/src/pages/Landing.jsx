import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, Shield, Zap, ArrowRight, Star, CheckCircle, ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

/* ── helpers ── */
const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } };
const fadeIn  = { hidden: { opacity: 0 }, show: { opacity: 1 } };
const stagger = { show: { transition: { staggerChildren: 0.12 } } };

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/* ── data ── */
const features = [
  { icon: CalendarDays, title: 'Easy Scheduling',       desc: 'Book appointments in seconds with our intuitive step-by-step flow.' },
  { icon: Clock,        title: 'Real-Time Availability', desc: 'See open slots instantly — no back-and-forth, no waiting.' },
  { icon: Shield,       title: 'Secure & Private',      desc: 'JWT-authenticated, encrypted at rest and in transit (HTTPS/TLS).' },
  { icon: Zap,          title: 'Instant Confirmation',  desc: 'Confirmed the moment you book — no manual approval needed.' },
];

const stats = [
  { value: '500+', label: 'Concurrent users' },
  { value: '95%',  label: 'Uptime SLA' },
  { value: '60%',  label: 'Time saved' },
  { value: '4.9★', label: 'User rating' },
];

const services = [
  { emoji: '🏥', name: 'Medical Clinics',   desc: 'Streamlined patient scheduling',       img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80' },
  { emoji: '💆', name: 'Salons & Spas',     desc: 'Beauty appointments at your fingertips', img: 'https://images.unsplash.com/photo-1560066984-138daaa1444f?w=400&q=80' },
  { emoji: '💼', name: 'Consulting Firms',  desc: 'Business meetings, seamlessly organized', img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&q=80' },
  { emoji: '🦷', name: 'Dental Practices', desc: 'Dental care without the wait',           img: 'https://images.unsplash.com/photo-1588776814546-1ffbb172d936?w=400&q=80' },
];

const testimonials = [
  { name: 'Abena Mensah',   role: 'Clinic Manager',      text: 'BookEase reduced our no-shows by 40%. Our reception team now has so much more time.', avatar: 'https://i.pravatar.cc/64?img=47' },
  { name: 'Kofi Asante',    role: 'Salon Owner',         text: 'My clients love being able to book at midnight! Revenue is up 25% since we switched.',   avatar: 'https://i.pravatar.cc/64?img=12' },
  { name: 'Ama Boateng',    role: 'Business Consultant', text: 'Clean, fast, and professional. Exactly what I needed to manage my client meetings.',      avatar: 'https://i.pravatar.cc/64?img=32' },
];

const steps = [
  { n: '01', title: 'Create an Account', desc: 'Sign up in seconds — just your name and email.' },
  { n: '02', title: 'Pick a Service',    desc: 'Browse all available services and choose yours.' },
  { n: '03', title: 'Choose a Slot',     desc: 'Select date & time, confirm, and you\'re done.' },
];

/* ── animated section wrapper ── */
function Section({ children, className = '' }) {
  const [ref, inView] = useInView();
  return (
    <motion.section
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ══════════════════════════════════════════ */
export default function Landing() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">

      {/* ── NAV ── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center shadow-md">
              <CalendarDays className="w-5 h-5 text-white" />
            </div>
            <span className={`text-xl font-bold transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>BookEase</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login" className={`font-medium transition-colors hidden sm:block ${scrolled ? 'text-gray-600 hover:text-primary-600' : 'text-white/80 hover:text-white'}`}>Sign In</Link>
            <Link to="/register" className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-400 text-white font-semibold rounded-xl shadow-md transition-colors text-sm">
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </motion.header>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* full-screen background image */}
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920&q=85"
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center -z-20"
        />
        {/* gradient overlay so text is readable */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-950/85 via-primary-900/75 to-indigo-900/60" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center py-20">
          {/* left */}
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white/90 border border-white/20 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" /> DCIT 307 — Group 24 · University of Ghana
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl sm:text-6xl font-extrabold text-white leading-tight mb-6">
              Book Appointments<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">Effortlessly</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-xl text-white/75 mb-10 leading-relaxed max-w-lg">
              A modern scheduling platform for service businesses. Reduce booking overhead by <strong className="text-white">60%</strong> and delight your clients from day one.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Link to="/register" className="inline-flex items-center gap-2 px-8 py-3 bg-primary-500 hover:bg-primary-400 text-white font-semibold rounded-xl text-base shadow-xl transition-colors">
                Start Booking Free <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/login" className="inline-flex items-center gap-2 px-8 py-3 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/30 text-base transition-colors">
                Sign In
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} className="flex items-center gap-6 mt-10">
              {['No credit card', 'Free to use', '2-min setup'].map((t) => (
                <span key={t} className="flex items-center gap-1.5 text-sm text-white/70 font-medium">
                  <CheckCircle className="w-4 h-4 text-green-400" /> {t}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* right — hero image collage */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full h-[520px]">
              {/* main image */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-3xl overflow-hidden shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1606857521015-7f9fcf423740?w=700&q=85"
                  alt="Booking dashboard"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/30 to-transparent" />
              </motion.div>

              {/* floating card 1 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-6 -left-8 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 w-56"
              >
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Just confirmed</p>
                  <p className="font-semibold text-gray-800 text-sm">Hair Styling · 10:30</p>
                </div>
              </motion.div>

              {/* floating card 2 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
                className="absolute -top-4 -right-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 w-52"
              >
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                  <CalendarDays className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">Today's bookings</p>
                  <p className="font-semibold text-gray-800 text-sm">12 Appointments</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-gray-400" />
        </motion.div>
      </section>

      {/* ── STATS BAR ── */}
      <Section className="py-14 bg-primary-600">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="text-center">
              <p className="text-4xl font-extrabold text-white">{s.value}</p>
              <p className="text-primary-200 mt-1 font-medium">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ── FEATURES ── */}
      <Section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Features</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">Everything you need to manage appointments</h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">Powerful tools built for modern service businesses, designed to save time and delight clients.</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(37,99,235,0.1)' }}
                className="card cursor-default transition-shadow"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── SERVICES / USE CASES ── */}
      <Section className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Use Cases</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">Built for every service business</h2>
            <p className="text-gray-500 text-lg">From clinics to consulting firms, BookEase adapts to your needs</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <motion.div
                key={s.name}
                variants={fadeUp}
                whileHover={{ scale: 1.03 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 cursor-default"
              >
                <div className="h-40 overflow-hidden">
                  <img src={s.img} alt={s.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-4">
                  <div className="text-2xl mb-1">{s.emoji}</div>
                  <h3 className="font-semibold text-gray-900">{s.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── HOW IT WORKS ── */}
      <Section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div variants={fadeUp} className="text-center mb-16">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">How It Works</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">Three steps. That's all.</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {steps.map((s, i) => (
              <motion.div key={s.n} variants={fadeUp} className="relative text-center">
                {i < steps.length - 1 && (
                  <div className="hidden sm:block absolute top-7 left-[60%] w-full h-0.5 bg-gradient-to-r from-primary-300 to-gray-200" />
                )}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 3 }}
                  className="w-14 h-14 bg-gradient-to-br from-primary-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 shadow-lg shadow-primary-200"
                >
                  {s.n}
                </motion.div>
                <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── APP SCREENSHOT ── */}
      <Section className="py-24 px-4 bg-gradient-to-br from-primary-50 to-blue-50">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeUp}>
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Admin Dashboard</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-5">Full control for your business</h2>
            <ul className="space-y-4">
              {['Real-time analytics and booking overview', 'Manage services, time slots & pricing', 'View and update all client appointments', 'Role-based access: Admin & Client'].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary-500 mt-0.5 shrink-0" />
                  <span className="text-gray-600">{t}</span>
                </li>
              ))}
            </ul>
            <Link to="/register" className="btn-primary mt-8 inline-flex">
              Try the Admin Demo <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <motion.div
            variants={fadeUp}
            whileHover={{ scale: 1.02 }}
            className="rounded-3xl overflow-hidden shadow-2xl border border-gray-200"
          >
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=85"
              alt="Analytics dashboard"
              className="w-full h-80 object-cover object-top"
            />
          </motion.div>
        </div>
      </Section>

      {/* ── TESTIMONIALS ── */}
      <Section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div variants={fadeUp} className="text-center mb-14">
            <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">What users say</h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="card shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── CTA ── */}
      <Section className="py-24 px-4 bg-gradient-to-br from-primary-600 to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 -z-0">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        </div>
        <motion.div variants={fadeUp} className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to transform your booking experience?</h2>
          <p className="text-primary-200 text-lg mb-10">Join BookEase today — completely free. No credit card required.</p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link to="/register" className="inline-flex items-center gap-2 px-10 py-4 bg-white text-primary-600 font-bold rounded-2xl hover:bg-primary-50 transition-colors text-lg shadow-xl">
              Create Free Account <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </motion.div>
      </Section>

      {/* ── FOOTER ── */}
      <footer className="py-10 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
              <CalendarDays className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold">BookEase</span>
          </div>
          <p className="text-gray-500 text-sm text-center">© 2024 Group 24 · DCIT 307 · University of Ghana, Dept. of Computer Science</p>
          <div className="flex gap-4">
            <Link to="/login" className="text-gray-400 hover:text-white text-sm transition-colors">Sign In</Link>
            <Link to="/register" className="text-gray-400 hover:text-white text-sm transition-colors">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
