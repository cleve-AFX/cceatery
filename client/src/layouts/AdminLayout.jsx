import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Avatar, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu'
import PeopleIcon from '@mui/icons-material/People'
import LogoutIcon from '@mui/icons-material/Logout'
import HomeIcon from '@mui/icons-material/Home'

const navItems = [
  { to: '/admin',       label: 'Dashboard',    icon: <DashboardIcon fontSize="small" />,      exact: true },
  { to: '/admin/menu',  label: 'Manage Menu',  icon: <RestaurantMenuIcon fontSize="small" /> },
  { to: '/admin/users', label: 'Manage Users', icon: <PeopleIcon fontSize="small" /> },
]

function getInitials(name) {
  if (!name) return '?'
  return name.split(' ').map(p => p[0]?.toUpperCase() || '').join('').slice(0, 2)
}

export default function AdminLayout() {
  const location = useLocation()
  const navigate = useNavigate()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const user = (() => {
    try { return JSON.parse(localStorage.getItem('user')) } catch { return null }
  })()

  const isActive = (to, exact) =>
    exact ? location.pathname === to : location.pathname.startsWith(to)

  const handleConfirmSignOut = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setConfirmOpen(false)
    navigate('/admin/login')
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">

        {/* Brand */}
        <div className="px-5 py-6 border-b border-white/10">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="http://localhost:1337/uploads/Clarita_and_Cristines_LOGO.png"
              alt="Clarita & Christine's Eatery Logo"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <div className="font-display text-eatery-cream text-xs font-semibold leading-tight">
                Clarita &amp; Christine's
              </div>
              <div className="font-accent text-eatery-gold text-xs">Admin Panel</div>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4">
          <p className="px-3 mb-2 text-eatery-cream/40 text-[10px] uppercase tracking-widest font-semibold">
            Navigation
          </p>
          <ul className="flex flex-col gap-1">
            {navItems.map(({ to, label, icon, exact }) => (
              <li key={to}>
                <Link
                  to={to}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body font-medium transition-all duration-150 ${
                    isActive(to, exact)
                      ? 'bg-eatery-gold text-eatery-dark'
                      : 'text-eatery-cream/70 hover:text-eatery-cream hover:bg-white/10'
                  }`}
                >
                  {icon}
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 pt-4 border-t border-white/10">
            <p className="px-3 mb-2 text-eatery-cream/40 text-[10px] uppercase tracking-widest font-semibold">
              Website
            </p>
            <Link
              to="/"
              target="_blank"
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body font-medium text-eatery-cream/70 hover:text-eatery-cream hover:bg-white/10 transition-all"
            >
              <HomeIcon fontSize="small" />
              View Website
            </Link>
          </div>
        </nav>

        {/* User footer */}
        <div className="px-3 py-4 border-t border-white/10">
          {user && (
            <div className="flex items-center gap-3 px-3 py-2 mb-2">
              <Avatar sx={{ width: 32, height: 32, bgcolor: '#D4A017', color: '#2C1A0E', fontSize: '12px', fontWeight: 700 }}>
                {getInitials(user.name)}
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="text-eatery-cream text-xs font-semibold truncate">{user.name}</div>
                <div className="text-eatery-cream/50 text-[10px] truncate">{user.email}</div>
              </div>
            </div>
          )}
          <button
            onClick={() => setConfirmOpen(true)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body text-eatery-cream/70 hover:text-eatery-red hover:bg-eatery-red/10 transition-all"
          >
            <LogoutIcon fontSize="small" />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}
        PaperProps={{ sx: { borderRadius: '12px', padding: '8px', fontFamily: 'Lato, sans-serif' } }}>
        <DialogTitle sx={{ fontFamily: 'Playfair Display, serif', color: '#2C1A0E' }}>Sign out?</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ fontFamily: 'Lato, sans-serif', color: '#6B3A2A' }}>
            Are you sure you want to sign out of the admin panel?
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ padding: '12px 24px 20px', gap: 1 }}>
          <Button onClick={() => setConfirmOpen(false)} variant="outlined"
            sx={{ textTransform: 'none', borderColor: '#c8c0b4', color: '#6B3A2A', borderRadius: '6px' }}>
            Cancel
          </Button>
          <Button onClick={handleConfirmSignOut} variant="contained"
            sx={{ textTransform: 'none', fontWeight: 600, bgcolor: '#C0392B', borderRadius: '6px', '&:hover': { bgcolor: '#a93226' } }}>
            Yes, Sign Out
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}