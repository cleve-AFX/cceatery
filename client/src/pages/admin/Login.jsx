import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!email || !password) {
      setError('Please enter both email and password.')
      setLoading(false)
      return
    }

    try {
      const res = await fetch('http://localhost:1337/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.message || 'Login failed. Please try again.')
        setLoading(false)
        return
      }

      localStorage.setItem('token', data.user.id)
      localStorage.setItem('user', JSON.stringify({
        id: data.user.id,
        name: data.user.name,
        email: data.user.email,
      }))
      navigate('/admin')
    } catch {
      setError('Unable to reach the server. Please check if your backend is running.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-eatery-dark via-eatery-brown to-eatery-dark">
      {/* Pattern overlay */}
      <div className="absolute inset-0 bg-hero-pattern opacity-20" />

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-eatery-cream rounded-2xl shadow-2xl overflow-hidden">
          {/* Gold top stripe */}
          <div className="h-2 bg-eatery-gold" />

          <div className="p-8">
            {/* Logo */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-full bg-eatery-dark flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="font-display text-eatery-gold font-bold text-xl">CC</span>
              </div>
              <h1 className="font-display text-eatery-dark text-2xl font-bold">Admin Panel</h1>
              <p className="font-accent text-eatery-gold text-sm mt-1">Clarita &amp; Christine's Eatery</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-eatery-brown text-sm font-body font-medium mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="admin@eatery.com"
                  className="w-full border border-eatery-brown/30 rounded-xl px-4 py-2.5 text-sm font-body text-eatery-dark bg-white focus:outline-none focus:border-eatery-gold focus:ring-2 focus:ring-eatery-gold/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-eatery-brown text-sm font-body font-medium mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-eatery-brown/30 rounded-xl px-4 py-2.5 text-sm font-body text-eatery-dark bg-white focus:outline-none focus:border-eatery-gold focus:ring-2 focus:ring-eatery-gold/20 transition-all"
                />
              </div>

              {error && (
                <div className="bg-eatery-red/10 border border-eatery-red/30 rounded-xl py-2 px-3 text-center">
                  <p className="text-eatery-red text-sm font-body">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-eatery-dark text-eatery-cream font-body font-bold text-sm hover:bg-eatery-gold hover:text-eatery-dark transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              >
                {loading ? 'Signing In...' : 'Sign In to Admin Panel'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link to="/" className="font-body text-eatery-brown/60 text-xs hover:text-eatery-gold transition-colors">
                ← Back to Website
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
