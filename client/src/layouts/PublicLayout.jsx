import { Outlet, Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'

const navLinks = [
  { to: '/',         label: 'Home' },
  { to: '/about',    label: 'About' },
  { to: '/menu',     label: 'Menu' },
  { to: '/location', label: 'Location' },
]

export default function PublicLayout() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [location])

  const isHome = location.pathname === '/'

  return (
    <div className="min-h-screen flex flex-col">
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome ? 'bg-eatery-dark shadow-lg py-3' : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
  <img
    src="http://localhost:1337/uploads/Clarita_and_Cristines_LOGO.png"
    alt="Clarita & Christine's Eatery"
    className="w-10 h-10 rounded-full object-cover shadow-md"
  />
  <div className="leading-tight">
    <div className="font-display text-eatery-cream text-sm font-semibold tracking-wide group-hover:text-eatery-gold transition-colors">
      Clarita &amp; Christine's
    </div>
    <div className="font-accent text-eatery-gold text-xs">Eatery</div>
  </div>
</Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`px-4 py-2 rounded-full text-sm font-body font-medium transition-all duration-200 ${
                  location.pathname === to
                    ? 'bg-eatery-gold text-eatery-dark'
                    : 'text-eatery-cream hover:text-eatery-gold hover:bg-white/10'
                }`}
              >
                {label}
              </Link>
            ))}
            <Link
              to="/admin/login"
              className="ml-3 px-4 py-2 rounded-full border border-eatery-gold text-eatery-gold text-sm font-medium hover:bg-eatery-gold hover:text-eatery-dark transition-all duration-200"
            >
              Admin
            </Link>
          </nav>

          <button
            className="md:hidden text-eatery-cream hover:text-eatery-gold transition-colors"
            onClick={() => setMobileOpen(v => !v)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-eatery-dark border-t border-eatery-brown/40 px-4 py-4 flex flex-col gap-2">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`px-4 py-3 rounded-lg text-sm font-body font-medium transition-colors ${
                  location.pathname === to
                    ? 'bg-eatery-gold text-eatery-dark'
                    : 'text-eatery-cream hover:text-eatery-gold'
                }`}
              >
                {label}
              </Link>
            ))}
            <Link
              to="/admin/login"
              className="mt-2 px-4 py-3 rounded-lg border border-eatery-gold text-eatery-gold text-sm font-body font-medium"
            >
              Admin Panel
            </Link>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-eatery-dark text-eatery-cream/70 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-display text-eatery-gold text-xl mb-3">Clarita &amp; Christine's Eatery</h3>
              <p className="text-sm leading-relaxed font-body">
                Authentic Filipino home cooking made with love, bringing families together one meal at a time.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-eatery-cream mb-3">Quick Links</h4>
              <div className="flex flex-col gap-2 text-sm font-body">
                {navLinks.map(({ to, label }) => (
                  <Link key={to} to={to} className="hover:text-eatery-gold transition-colors">{label}</Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-eatery-cream mb-3">Visit Us</h4>
              <p className="text-sm leading-relaxed font-body">
                Aratal Street, Brgy. Quirino<br />
                Solano, Nueva Vizcaya<br />
                <span className="text-eatery-gold">Open Daily: 7:00 AM – 3:00 PM</span>
              </p>
              <div className="flex gap-3 mt-4">
                <a href="https://facebook.com" target="_blank" rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-eatery-gold/20 flex items-center justify-center text-eatery-gold hover:bg-eatery-gold hover:text-eatery-dark transition-all text-xs font-bold">
                  f
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer"
                  className="w-8 h-8 rounded-full bg-eatery-gold/20 flex items-center justify-center text-eatery-gold hover:bg-eatery-gold hover:text-eatery-dark transition-all text-xs font-bold">
                  IG
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-eatery-cream/10 pt-6 text-center text-xs font-body">
            <span className="font-accent text-eatery-gold">Clarita &amp; Christine's Eatery</span>
            <span className="mx-2">·</span>
            © {new Date().getFullYear()} All rights reserved
          </div>
        </div>
      </footer>
    </div>
  )
}