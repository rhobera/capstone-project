import { motion } from 'framer-motion'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Users, MapPin, Bell, QrCode, ArrowRight, CheckCircle, Building2, Hospital, Banknote, Landmark, Star } from 'lucide-react'

export default function Landing() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const featuredPlaces = [
    {
      id: 1,
      name: "Commercial Bank of Ethiopia - Bole Branch",
      type: "Bank",
      location: "Bole, Addis Ababa",
      queue: 7,
      wait: "12 min"
    },
    {
      id: 2,
      name: "St. Paul Millennium Medical College Hospital",
      type: "Hospital",
      location: "Addis Ababa",
      queue: 11,
      wait: "25 min"
    },
    {
      id: 3,
      name: "Addis Ababa City Hall - Service Center",
      type: "Government",
      location: "Arada, Addis Ababa",
      queue: 4,
      wait: "8 min"
    }
  ]

  return (
    <div className="min-h-screen bg-zinc-950 text-white overflow-x-hidden">
      {/* ==================== HEADER / NAVBAR ==================== */}
      <nav className="sticky top-0 z-50 bg-zinc-950/90 backdrop-blur-lg border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-4xl font-bold text-sky-400 hover:text-sky-300 transition">
            Queuewise
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link to="/places" className="hover:text-sky-400 transition">Places</Link>
            <Link to="#how" className="hover:text-sky-400 transition">How it Works</Link>
            <Link to="#features" className="hover:text-sky-400 transition">Features</Link>
            <Link to="/login" className="hover:text-sky-400 transition">For Staff</Link>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <button
                onClick={() => navigate(user.role === 'staff' ? '/staff/dashboard' : '/customer/dashboard')}
                className="bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:bg-sky-400 hover:text-white transition-all"
              >
                Dashboard
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="hidden sm:block px-6 py-3 text-white border border-white/70 hover:border-white rounded-2xl font-medium transition"
                >
                  Log in
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="bg-sky-500 hover:bg-sky-600 px-8 py-3 rounded-2xl font-semibold transition-all flex items-center gap-2"
                >
                  Get Started <ArrowRight size={18} />
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* ==================== HERO SECTION ==================== */}
      <header className="pt-24 pb-20 bg-gradient-to-br from-zinc-950 via-sky-950 to-zinc-950">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-medium px-5 py-2 rounded-3xl">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
              </span>
              LIVE IN ADDIS ABABA
            </div>

            <h1 className="text-6xl md:text-7xl font-bold tracking-tighter leading-none">
              Skip the line.<br />
              <span className="text-sky-400">Join the real queue.</span>
            </h1>

            <p className="text-2xl text-zinc-400 max-w-lg">
              Digital queuing system for banks, hospitals, government offices, pharmacies and more across Ethiopia.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate('/login')}
                className="bg-white text-black text-xl px-10 py-6 rounded-3xl font-semibold flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-xl shadow-sky-500/20"
              >
                <Users size={28} /> Join as Customer
              </button>
              <button
                onClick={() => navigate('/login')}
                className="border-2 border-white text-white text-xl px-10 py-6 rounded-3xl font-semibold flex items-center justify-center gap-3 hover:bg-white hover:text-black transition-all"
              >
                For Staff &amp; Businesses
              </button>
            </div>

            <div className="flex items-center gap-8 text-sm">
              <div className="flex -space-x-4">
                <div className="w-8 h-8 bg-emerald-400 rounded-2xl ring-2 ring-zinc-950 flex items-center justify-center text-xs">🇪🇹</div>
                <div className="w-8 h-8 bg-sky-400 rounded-2xl ring-2 ring-zinc-950 flex items-center justify-center text-xs">🏦</div>
                <div className="w-8 h-8 bg-amber-400 rounded-2xl ring-2 ring-zinc-950 flex items-center justify-center text-xs">🏥</div>
              </div>
              <p className="text-zinc-400">
                Trusted by <span className="font-semibold text-white">12,847+</span> Ethiopians today
              </p>
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="relative hidden md:block"
          >
            <div className="bg-zinc-900 border border-zinc-700 rounded-3xl p-6 shadow-2xl">
              <div className="bg-zinc-950 rounded-2xl p-6 text-center">
                <div className="text-emerald-400 text-sm font-medium mb-2">YOUR TURN IN</div>
                <div className="text-8xl font-bold text-white mb-1">8</div>
                <div className="text-zinc-400">minutes</div>
                <div className="h-2 bg-zinc-800 rounded-full mt-8 mb-4 overflow-hidden">
                  <div className="h-full w-3/4 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full"></div>
                </div>
                <p className="text-xs text-zinc-500">Position • 4 of 14</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 bg-white text-black px-6 py-3 rounded-3xl shadow-xl flex items-center gap-3 text-sm font-semibold">
              <QrCode size={24} className="text-sky-500" />
              Scan QR when called
            </div>
          </motion.div>
        </div>
      </header>

      {/* ==================== STATS BAR ==================== */}
      <div className="bg-zinc-900 py-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 md:grid-cols-6 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-sky-400">14k+</div>
            <div className="text-zinc-400 text-sm">Tickets issued today</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-emerald-400">98%</div>
            <div className="text-zinc-400 text-sm">Average satisfaction</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-amber-400">47</div>
            <div className="text-zinc-400 text-sm">Locations in Addis Ababa</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-white">8.2 min</div>
            <div className="text-zinc-400 text-sm">Average wait time saved</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-400">4.9★</div>
            <div className="text-zinc-400 text-sm">App Store rating</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-rose-400">24/7</div>
            <div className="text-zinc-400 text-sm">Real-time updates</div>
          </div>
        </div>
      </div>

      {/* ==================== HOW IT WORKS ==================== */}
      <section id="how" className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold tracking-tight mb-4">How Queuewise Works</h2>
            <p className="text-zinc-400 text-xl max-w-md mx-auto">Four simple steps. Zero waiting in line.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Choose Location", desc: "Browse real places near you in Addis Ababa", icon: MapPin },
              { step: "02", title: "Join Queue", desc: "Select service and get instant digital ticket", icon: Users },
              { step: "03", title: "Wait Anywhere", desc: "Get live updates &amp; ETA on your phone", icon: Bell },
              { step: "04", title: "Scan &amp; Go", desc: "Show QR code when your number is called", icon: QrCode }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto bg-zinc-900 group-hover:bg-sky-500 transition rounded-3xl flex items-center justify-center text-3xl font-bold text-sky-400 mb-6">
                  {item.step}
                </div>
                <item.icon className="w-12 h-12 mx-auto mb-6 text-sky-400" />
                <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                <p className="text-zinc-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FEATURES ==================== */}
      <section id="features" className="py-20 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-bold tracking-tight mb-8">Built for real life in Ethiopia</h2>
              <div className="space-y-8">
                {[
                  { title: "Live Queue Tracking", desc: "See your exact position and ETA updated every 10 seconds" },
                  { title: "Multi-Service Queues", desc: "Teller, Loan, ATM, Consultation — choose exactly what you need" },
                  { title: "QR Digital Tickets", desc: "No paper. Just scan your phone when called" },
                  { title: "Staff Dashboard", desc: "Real-time control panel for your team to call next customer" }
                ].map((f, i) => (
                  <div key={i} className="flex gap-4">
                    <CheckCircle className="text-emerald-400 mt-1" size={28} />
                    <div>
                      <h4 className="font-semibold text-xl">{f.title}</h4>
                      <p className="text-zinc-400">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-black rounded-3xl p-8 border border-zinc-700">
              <div className="aspect-video bg-zinc-950 rounded-2xl flex items-center justify-center text-sky-400 text-7xl font-light">
                📱
              </div>
              <p className="text-center text-sm text-zinc-500 mt-6">Mobile-first experience — works perfectly on any Ethiopian network</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FEATURED PLACES ==================== */}
      <section className="py-20 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-5xl font-bold tracking-tight">Places near you right now</h2>
            <Link to="/places" className="text-sky-400 flex items-center gap-2 hover:gap-3 transition">
              See all places <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredPlaces.map(place => (
              <motion.div
                key={place.id}
                whileHover={{ scale: 1.03 }}
                className="bg-zinc-900 border border-zinc-700 rounded-3xl p-6 hover:border-sky-400 transition"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-xs uppercase tracking-widest font-medium text-sky-400">{place.type}</span>
                    <h3 className="text-xl font-semibold mt-1">{place.name}</h3>
                    <p className="text-zinc-400 text-sm">{place.location}</p>
                  </div>
                  {place.type === "Bank" && <Banknote className="text-amber-400" size={32} />}
                  {place.type === "Hospital" && <Hospital className="text-rose-400" size={32} />}
                  {place.type === "Government" && <Landmark className="text-blue-400" size={32} />}
                </div>

                <div className="flex justify-between text-sm bg-zinc-800 rounded-2xl p-4">
                  <div>
                    <span className="block text-zinc-400">Current queue</span>
                    <span className="text-3xl font-bold text-white">{place.queue}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-zinc-400">Est. wait</span>
                    <span className="text-3xl font-bold text-emerald-400">{place.wait}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS ==================== */}
      <section className="py-20 bg-zinc-900">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold tracking-tight mb-12">Real people. Real time saved.</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Abebe Tesfaye", role: "Customer at CBE Bole", text: "I saved 45 minutes at the bank today. The live updates are perfect!" },
              { name: "Dr. Selamawit Kebede", role: "Doctor, St. Paul Hospital", text: "As staff I can call the next patient in one click. Game changer." },
              { name: "Meron Haile", role: "ID Renewal at City Hall", text: "No more standing for hours. I got my ticket and waited in my car." }
            ].map((t, i) => (
              <div key={i} className="bg-zinc-800 rounded-3xl p-8 text-left">
                <div className="flex gap-1 text-amber-400 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-lg leading-relaxed mb-8">“{t.text}”</p>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-zinc-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FINAL CTA ==================== */}
      <div className="py-20 bg-gradient-to-r from-sky-600 to-emerald-600 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-5xl font-bold mb-6">Ready to skip the line?</h2>
          <p className="text-xl mb-10">Join thousands of Ethiopians already using Queuewise every day.</p>
          <button
            onClick={() => navigate('/login')}
            className="bg-white text-black text-2xl px-14 py-7 rounded-3xl font-semibold hover:scale-105 transition-all shadow-2xl"
          >
            Start Now — It's Free
          </button>
          <p className="text-xs text-white/70 mt-6">No credit card • Takes 15 seconds</p>
        </div>
      </div>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-black py-16 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-5 gap-12">
          <div className="md:col-span-2">
            <div className="text-4xl font-bold text-sky-400 mb-4">Queuewise</div>
            <p className="text-zinc-400 max-w-xs">
              Digital queue management system made for Ethiopia. Real places. Real time. Real convenience.
            </p>
            <div className="mt-8 text-xs text-zinc-500">
              Capstone Project • 2026<br />
              Addis Ababa, Ethiopia
            </div>
          </div>

          <div>
            <div className="font-semibold mb-6 text-white">Product</div>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li><Link to="/places">Browse Places</Link></li>
              <li><a href="#how">How it Works</a></li>
              <li><a href="#features">Features</a></li>
              <li>Download App (coming soon)</li>
            </ul>
          </div>

          <div>
            <div className="font-semibold mb-6 text-white">For Businesses</div>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li><Link to="/login">Staff Login</Link></li>
              <li>Analytics Dashboard</li>
              <li>Partner with us</li>
              <li>Pricing</li>
            </ul>
          </div>

          <div>
            <div className="font-semibold mb-6 text-white">Company</div>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li>About Us</li>
              <li>Contact</li>
              <li>Blog</li>
              <li>Support</li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-zinc-800 text-xs text-zinc-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 Queuewise. All rights reserved. Made for your Capstone with ❤️</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Ethiopia 🇪🇹</a>
          </div>
        </div>
      </footer>
    </div>
  )
}