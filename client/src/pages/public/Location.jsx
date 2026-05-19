export default function Location() {
  return (
    <div className="pt-20">

      {/* Header */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-br from-eatery-dark via-eatery-brown to-eatery-dark">
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="font-accent text-eatery-gold text-2xl mb-3">Find Us</p>
          <h1 className="font-display text-eatery-cream text-5xl font-bold mb-4">Location</h1>
          <p className="text-eatery-cream/70 font-body text-lg">We're easy to find — just follow the aroma!</p>
        </div>
      </section>

      {/* Restaurant photo + info */}
      <section className="py-20 bg-eatery-cream">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Restaurant Photo */}
            <div>
              <div className="rounded-2xl overflow-hidden shadow-lg border border-eatery-gold/20">
                <img
                  src="http://localhost:1337/uploads/restaurant_photo.png"
                  alt="Clarita & Christine's Eatery"
                  className="w-full h-auto object-cover"
                />
              </div>
              <p className="mt-3 text-center text-eatery-brown/60 font-body text-xs">
                📍 Aratal Street, Brgy. Quirino, Solano, Nueva Vizcaya
              </p>
            </div>

            {/* Info */}
            <div className="space-y-5">
              <div>
                <p className="section-label">Visit Us</p>
                <h2 className="font-display text-3xl text-eatery-dark font-bold mb-4">Getting Here</h2>
                <p className="text-eatery-brown/80 font-body text-sm leading-relaxed">
                  Clarita &amp; Christine's Eatery is a local dining spot located along Aratal Street
                  in Brgy. Quirino, Solano, Nueva Vizcaya. Look for our red-and-white signage near Big Brew Aratal Branch.
                </p>
              </div>

              {/* Address */}
              <div className="card">
                <h3 className="font-display text-eatery-dark font-semibold mb-3">📍 Address</h3>
                <p className="font-body text-eatery-brown text-sm leading-relaxed">
                  Aratal Street, Brgy. Quirino<br />
                  Solano, Nueva Vizcaya<br />
                  Philippines
                </p>
              </div>

              {/* Hours */}
              <div className="card">
                <h3 className="font-display text-eatery-dark font-semibold mb-3">🕐 Operating Hours</h3>
                <div className="space-y-2 font-body text-sm">
                  {[
                    { day: 'Monday – Friday', hours: '7:00 AM – 3:00 PM' },
                    { day: 'Saturday',        hours: '7:00 AM – 3:00 PM' },
                    { day: 'Sunday',          hours: '7:00 AM – 3:00 PM' },
                  ].map(({ day, hours }) => (
                    <div key={day} className="flex justify-between">
                      <span className="text-eatery-brown/80">{day}</span>
                      <span className="text-eatery-red font-medium">{hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="card">
                <h3 className="font-display text-eatery-dark font-semibold mb-3">📞 Contact Us</h3>
                <div className="space-y-2 font-body text-sm text-eatery-brown">
                  <div>📱 +63 917 123 4567</div>
                  <div>📧 hello@claritachristines.ph</div>
                  <div className="flex gap-4 mt-3">
                    <a href="https://facebook.com" target="_blank" rel="noreferrer"
                      className="text-eatery-gold hover:text-eatery-red transition-colors font-medium">
                      Facebook →
                    </a>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer"
                      className="text-eatery-gold hover:text-eatery-red transition-colors font-medium">
                      Instagram →
                    </a>
                  </div>
                </div>
              </div>

              {/* Landmark */}
              <div className="bg-eatery-dark rounded-2xl p-5 text-eatery-cream">
                <h3 className="font-display text-eatery-gold font-semibold mb-2">🗺️ Landmark</h3>
                <p className="font-body text-sm text-eatery-cream/80 leading-relaxed">
                  Located along Aratal Street in Brgy. Quirino, Solano, Nueva Vizcaya.
                  Ask locals for Clarita &amp; Christine's Eatery — everyone in the neighborhood knows us!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}