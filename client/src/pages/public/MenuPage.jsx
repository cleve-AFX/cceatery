import { useState, useEffect } from 'react'
import axios from 'axios'

const CATEGORIES = ['All', 'Main Dish', 'Soup', 'Vegetable', 'Seafood', 'Side Dish', 'Dessert', 'Drinks']

export default function MenuPage() {
  const [items, setItems]       = useState([])
  const [category, setCategory] = useState('All')
  const [loading, setLoading]   = useState(true)
  const [search, setSearch]     = useState('')

  useEffect(() => {
    axios.get('http://localhost:1337/menu')
      .then(res => setItems(res.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered = items.filter(item => {
    const matchesCat    = category === 'All' || item.category === category
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
      (item.description || '').toLowerCase().includes(search.toLowerCase())
    return matchesCat && matchesSearch && item.available !== false
  })

  const grouped = filtered.reduce((acc, item) => {
    const cat = item.category || 'Other'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(item)
    return acc
  }, {})

  return (
    <div className="pt-20">
      <section className="py-20 relative overflow-hidden bg-gradient-to-br from-eatery-dark via-eatery-brown to-eatery-dark">
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="font-accent text-eatery-gold text-2xl mb-3">What We Serve</p>
          <h1 className="font-display text-eatery-cream text-5xl font-bold mb-4">Our Menu</h1>
          <p className="text-eatery-cream/70 font-body text-lg">Fresh, made-to-order Filipino comfort food. Prices per serving.</p>
        </div>
      </section>

      <section className="sticky top-16 z-30 bg-white shadow-sm border-b border-eatery-gold/20">
        <div className="max-w-6xl mx-auto px-4 py-3">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button key={cat} onClick={() => setCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-all ${
                    category === cat ? 'bg-eatery-dark text-eatery-cream' : 'bg-eatery-light text-eatery-brown hover:bg-eatery-gold/20'
                  }`}>
                  {cat}
                </button>
              ))}
            </div>
            <input type="text" placeholder="Search dishes..." value={search}
              onChange={e => setSearch(e.target.value)}
              className="border border-eatery-gold/40 rounded-full px-4 py-1.5 text-sm font-body focus:outline-none focus:border-eatery-gold bg-eatery-cream text-eatery-dark w-48" />
          </div>
        </div>
      </section>

      <section className="py-12 bg-eatery-cream min-h-[60vh]">
        <div className="max-w-6xl mx-auto px-4">
          {loading ? (
            <div className="text-center py-20">
              <div className="text-4xl mb-4">🍲</div>
              <p className="font-body text-eatery-brown">Loading our delicious menu...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-5xl mb-4">🔍</div>
              <p className="font-display text-eatery-dark text-2xl font-semibold mb-2">No dishes found</p>
              <p className="text-eatery-brown/70 font-body">Try a different category or search term.</p>
            </div>
          ) : category === 'All' ? (
            Object.entries(grouped).map(([cat, catItems]) => (
              <div key={cat} className="mb-12">
                <div className="flex items-center gap-4 mb-6">
                  <h2 className="font-display text-eatery-dark text-2xl font-bold">{cat}</h2>
                  <div className="flex-1 h-px bg-eatery-gold/30" />
                  <span className="font-body text-eatery-brown/60 text-sm">{catItems.length} items</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {catItems.map(item => <MenuCard key={item._id} item={item} />)}
                </div>
              </div>
            ))
          ) : (
            <div>
              <h2 className="font-display text-eatery-dark text-2xl font-bold mb-6">
                {category} <span className="text-eatery-gold">({filtered.length})</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map(item => <MenuCard key={item._id} item={item} />)}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-8 bg-eatery-light">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="font-body text-eatery-brown/70 text-sm">
            ℹ️ Prices are per serving. Menu items may vary based on availability. For bulk orders or catering, please call us directly.
          </p>
        </div>
      </section>
    </div>
  )
}

function MenuCard({ item }) {
  return (
    <div className="card-hover overflow-hidden flex flex-col">
      <div className="h-48 overflow-hidden bg-eatery-light flex items-center justify-center flex-shrink-0">
        {item.photo ? (
          <img src={`http://localhost:1337${item.photo}`} alt={item.name} className="w-full h-full object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-2 text-eatery-gold/40">
            <span className="text-4xl">🍽️</span>
            <span className="text-xs font-body">No photo yet</span>
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex-1 mb-3">
          <h3 className="font-display text-eatery-dark font-semibold text-lg leading-tight mb-1">{item.name}</h3>
          {item.description && (
            <p className="text-eatery-brown/70 font-body text-xs leading-relaxed line-clamp-3">{item.description}</p>
          )}
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-eatery-light">
          <span className="category-badge">{item.category}</span>
          <span className="price-tag">₱{Number(item.price).toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}