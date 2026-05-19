import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu'
import PeopleIcon from '@mui/icons-material/People'
import VisibilityIcon from '@mui/icons-material/Visibility'

export default function Dashboard() {
  const [menuCount, setMenuCount]     = useState(0)
  const [userCount, setUserCount]     = useState(0)
  const [recentItems, setRecentItems] = useState([])
  const [loading, setLoading]         = useState(true)

  const user = (() => { try { return JSON.parse(localStorage.getItem('user')) } catch { return null } })()

  useEffect(() => {
    Promise.all([
      axios.get('http://localhost:1337/menu'),
      axios.get('http://localhost:1337/users-db'),
    ]).then(([menuRes, usersRes]) => {
      setMenuCount(menuRes.data.length)
      setUserCount(usersRes.data.length)
      setRecentItems(menuRes.data.slice(-5).reverse())
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-eatery-dark text-3xl font-bold">
          Welcome back, {user?.name?.split(' ')[0] || 'Admin'}! 👋
        </h1>
        <p className="text-eatery-brown/70 font-body mt-1">Here's what's happening at Clarita &amp; Christine's Eatery.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        {[
          { label: 'Menu Items',  value: menuCount, icon: <RestaurantMenuIcon />, color: 'bg-eatery-gold', link: '/admin/menu' },
          { label: 'Admin Users', value: userCount, icon: <PeopleIcon />,         color: 'bg-eatery-red',  link: '/admin/users' },
        ].map(({ label, value, icon, color, link }) => (
          <Link key={label} to={link} className="card flex items-center gap-5 hover:shadow-md transition-all duration-200 group">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform ${color}`}>
              {icon}
            </div>
            <div>
              <div className="font-display text-eatery-dark text-3xl font-bold">{loading ? '...' : value}</div>
              <div className="font-body text-eatery-brown/70 text-sm">{label}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="card">
          <h2 className="form-heading">Quick Actions</h2>
          <div className="flex flex-col gap-3">
            <Link to="/admin/menu" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-eatery-gold text-eatery-dark font-body font-medium text-sm hover:bg-yellow-400 transition-colors">
              <RestaurantMenuIcon fontSize="small" /> Manage Menu Items
            </Link>
            <Link to="/admin/users" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-eatery-dark text-eatery-cream font-body font-medium text-sm hover:bg-eatery-brown transition-colors">
              <PeopleIcon fontSize="small" /> Manage Users
            </Link>
            <Link to="/" target="_blank" className="flex items-center gap-3 px-4 py-3 rounded-xl border border-eatery-gold text-eatery-brown font-body font-medium text-sm hover:bg-eatery-light transition-colors">
              <VisibilityIcon fontSize="small" /> View Public Website
            </Link>
          </div>
        </div>

        <div className="card">
          <h2 className="form-heading">Latest Menu Items</h2>
          {loading ? (
            <p className="text-eatery-brown/60 font-body text-sm">Loading...</p>
          ) : recentItems.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-eatery-brown/60 font-body text-sm mb-3">No menu items yet.</p>
              <Link to="/admin/menu" className="text-eatery-gold text-sm font-medium hover:underline">Add your first item →</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentItems.map(item => (
                <div key={item._id} className="flex items-center justify-between py-2 border-b border-eatery-light last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-eatery-light flex items-center justify-center overflow-hidden flex-shrink-0">
                      {item.photo ? <img src={`http://localhost:1337${item.photo}`} alt={item.name} className="w-full h-full object-cover rounded-lg" /> : <span className="text-lg">🍽️</span>}
                    </div>
                    <div>
                      <p className="font-body text-eatery-dark text-sm font-medium">{item.name}</p>
                      <p className="font-body text-eatery-brown/60 text-xs">{item.category}</p>
                    </div>
                  </div>
                  <span className="font-body text-eatery-red font-bold text-sm">₱{Number(item.price).toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-eatery-dark rounded-2xl p-6 text-eatery-cream">
        <h3 className="font-display text-eatery-gold text-lg font-semibold mb-2">🍲 Clarita &amp; Christine's Eatery Admin Panel</h3>
        <p className="font-body text-eatery-cream/70 text-sm leading-relaxed">
          Use this panel to add, edit, and remove menu items. All changes are immediately reflected on the public-facing menu page.
        </p>
      </div>
    </div>
  )
}