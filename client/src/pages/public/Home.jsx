import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const HERO_DISHES = ['Adobong Baboy', 'Sinigang na Manok', 'Pritong Isda', 'Monggo Guisado']

export default function Home() {
  const [featuredItems, setFeaturedItems] = useState([])
  const [heroIndex, setHeroIndex] = useState(0)

  useEffect(() => {
    axios.get('http://localhost:1337/menu')
      .then(res => {
  const preferred = ['Adobong Baboy', 'Adobong Manok', 'Sinigang na Baboy', 'Tinola', 'Pritong Bangus', 'Kare-Kare']
  const sorted = preferred
    .map(name => res.data.find(item => item.name === name))
    .filter(Boolean)
  setFeaturedItems(sorted.length >= 6 ? sorted : res.data.slice(0, 6))
})
      .catch(() => {})
  }, [])

  useEffect(() => {
    const interval = setInterval(() => setHeroIndex(i => (i + 1) % HERO_DISHES.length), 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-eatery-dark via-eatery-brown to-eatery-dark">
        {/* Pattern overlay */}
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <p className="font-accent text-eatery-gold text-2xl md:text-3xl mb-4 animate-fadeIn">
            Welcome to
          </p>
          <h1 className="font-display text-eatery-cream leading-tight mb-4 text-5xl md:text-7xl">
            Clarita &amp; Christine's
            <br />
            <span className="text-eatery-gold">Eatery</span>
          </h1>
          <p className="text-eatery-cream/70 font-body text-lg md:text-xl mb-3 max-w-2xl mx-auto leading-relaxed">
            Authentic Filipino home cooking — made with love, served with heart.
          </p>

          {/* Rotating dish name */}
          <div className="h-10 flex items-center justify-center mb-8">
            <span className="font-accent text-eatery-gold text-xl">
              Today's favorite: {HERO_DISHES[heroIndex]}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu" className="btn-primary shadow-lg hover:shadow-xl hover:-translate-y-0.5">
              See Our Menu
            </Link>
            <Link to="/about" className="btn-outline">
              Our Story
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-eatery-cream/40 text-xs font-body">
          <span>scroll</span>
          <div className="w-px h-8 bg-eatery-cream/20 animate-pulse" />
        </div>
      </section>

      {/* ── Why us ── */}
      <section className="py-20 bg-eatery-cream">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-14">
            <p className="section-label">The Clarita &amp; Christine Promise</p>
            <h2 className="font-display text-eatery-dark text-4xl font-bold">Why Families Love Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { emoji: '🍲', title: 'Home-Cooked Taste',  desc: 'Every dish is prepared fresh daily using traditional recipes passed down through generations.' },
              { emoji: '🌿', title: 'Fresh Ingredients',  desc: 'We source local vegetables, meats, and seafood every morning for the best flavors.' },
              { emoji: '❤️', title: 'Made with Love',     desc: "Clarita and Christine cook every meal as if they're feeding their own family." },
            ].map(({ emoji, title, desc }) => (
              <div key={title} className="text-center p-8 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow border border-eatery-gold/10">
                <div className="text-5xl mb-5">{emoji}</div>
                <h3 className="font-display text-eatery-dark text-xl font-semibold mb-3">{title}</h3>
                <p className="text-eatery-brown/80 font-body text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Menu ── */}
      {featuredItems.length > 0 && (
        <section className="py-20 bg-eatery-light">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-14">
              <p className="section-label">From Our Kitchen</p>
              <h2 className="font-display text-eatery-dark text-4xl font-bold">Popular Dishes</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredItems.map(item => <MenuCard key={item._id} item={item} />)}
            </div>
            <div className="text-center mt-10">
              <Link to="/menu" className="btn-secondary">
                View Full Menu
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── Hours & Social ── */}
      <section className="py-20 bg-eatery-dark text-eatery-cream">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="section-label">We're Open</p>
            <h2 className="font-display text-4xl font-bold mb-6">Come Visit Us</h2>
            <div className="space-y-3 font-body text-eatery-cream/80">
              {[
                { day: 'Monday – Friday', hours: '7:00 AM – 3:00 PM' },
                { day: 'Saturday',        hours: '7:00 AM – 3:00 PM' },
                { day: 'Sunday',          hours: '7:00 AM – 3:00 PM' },
              ].map(({ day, hours }) => (
                <div key={day} className="flex justify-between max-w-xs">
                  <span>{day}</span>
                  <span className="text-eatery-gold">{hours}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-eatery-cream/60 text-sm font-body">
              📍 Aratal Street, Brgy. Quirino, Solano, Nueva Vizcaya
            </p>
          </div>
          <div>
            <p className="section-label">Follow Along</p>
            <h2 className="font-display text-3xl font-bold mb-4">Find Us on Social Media</h2>
            <p className="text-eatery-cream/70 font-body mb-6 text-sm leading-relaxed">
              See daily specials, behind-the-scenes kitchen action, and happy customer stories.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-blue-700 hover:bg-blue-600 transition-colors text-sm font-body font-medium text-white"
              >
                📘 Facebook
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-orange-400 via-red-500 to-pink-600 hover:opacity-90 transition-opacity text-sm font-body font-medium text-white"
              >
                📷 Instagram
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function MenuCard({ item }) {
  return (
    <div className="card-hover overflow-hidden">
      {/* Photo */}
      <div className="h-44 overflow-hidden bg-eatery-light flex items-center justify-center">
        {item.photo ? (
          <img
            src={`http://localhost:1337${item.photo}`}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-5xl">🍽️</span>
        )}
      </div>
      {/* Info */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-eatery-dark font-semibold text-lg leading-tight">{item.name}</h3>
          <span className="price-tag whitespace-nowrap">₱{Number(item.price).toFixed(2)}</span>
        </div>
        {item.description && (
          <p className="text-eatery-brown/70 font-body text-xs leading-relaxed line-clamp-2">{item.description}</p>
        )}
        <span className="category-badge mt-3">{item.category}</span>
      </div>
    </div>
  )
}
