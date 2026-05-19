export default function About() {
  return (
    <div className="pt-20">
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-eatery-dark via-eatery-brown to-eatery-dark">
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <p className="font-accent text-eatery-gold text-2xl mb-3">Our Story</p>
          <h1 className="font-display text-eatery-cream text-5xl font-bold mb-4">About Us</h1>
          <p className="text-eatery-cream/70 font-body text-lg max-w-2xl mx-auto">
            Two mothers, one kitchen, a lifetime of recipes.
          </p>
        </div>
      </section>

      <section className="py-20 bg-eatery-cream">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <p className="section-label">How It All Began</p>
              <h2 className="font-display text-3xl text-eatery-dark font-bold mb-5">A Dream Born in the Kitchen</h2>
              <p className="text-eatery-brown/80 font-body text-base leading-relaxed mb-4">
                Clarita &amp; Christine's Eatery was born from the dream of two childhood friends — Clarita Mendoza and Christine Santos — who grew up cooking side by side in their hometown of Nueva Vizcaya.
              </p>
              <p className="text-eatery-brown/80 font-body text-base leading-relaxed mb-4">
                In 2008, they pooled their savings and opened a small <span className="italic font-medium text-eatery-red">carinderia</span> at the corner of Aratal Street, Solano, Nueva Vizcaya, serving simple but deeply flavorful Filipino comfort food to workers and students in the neighborhood.
              </p>
              <p className="text-eatery-brown/80 font-body text-base leading-relaxed">
                Word spread quickly. Within months, their humble eatery became a community staple — a place where people came not just for food, but for the warmth and familiarity of home.
              </p>
            </div>
            <div className="bg-eatery-dark rounded-2xl p-8 text-center shadow-xl">
              <div className="text-7xl mb-4">🍳</div>
              <p className="font-display text-eatery-gold text-2xl mb-2">Est. 2008</p>
              <p className="text-eatery-cream/70 font-body text-sm">Serving Nueva Vizcaya with love for over 16 years</p>
            </div>
          </div>

          <div className="mb-20">
            <div className="text-center mb-12">
              <p className="section-label">Our Journey</p>
              <h2 className="font-display text-3xl text-eatery-dark font-bold">Milestones</h2>
            </div>
            <div className="relative">
              <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-eatery-gold/30 hidden md:block" />
              {[
                { year: '2008', event: 'Opened as a small carinderia on Aratal Street with limited tables and a dream.' },
                { year: '2011', event: 'Expanded the dining area after getting popular in the community.' },
                { year: '2015', event: 'Introduced catering services for birthdays, and special occasions.' },
                { year: '2020', event: 'Survived the pandemic by pivoting to delivery and takeout, strengthening community bonds.' },
                { year: '2024', event: 'Renovated the restaurant to accomodate more dining space while keeping the authentic carinderia spirit alive.' },
              ].map(({ year, event }, i) => (
                <div key={year} className={`relative flex items-center gap-8 mb-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className="card inline-block max-w-sm">
                      <span className="font-display text-eatery-red font-bold text-lg">{year}</span>
                      <p className="text-eatery-brown/80 font-body text-sm mt-1 leading-relaxed">{event}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-4 h-4 rounded-full bg-eatery-gold border-4 border-eatery-cream shadow-md z-10 flex-shrink-0" />
                  <div className="flex-1 hidden md:block" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-center mb-12">
              <p className="section-label">The People Behind the Food</p>
              <h2 className="font-display text-3xl text-eatery-dark font-bold">Meet the Founders</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  name: 'Clarita Mendoza',
                  role: 'Head Cook & Co-founder',
                  desc: "Clarita's adobo and sinigang are legendary in Nueva Vizcaya. She learned to cook from her lola and has been perfecting her craft for over the years."
                },
                {
                  name: 'Christine Santos',
                  role: 'Kitchen Manager & Co-founder',
                  desc: 'Christine handles the business side and the soups. Her monggo guisado and pinakbet have earned a loyal following. She believes good food should be accessible to everyone.'
                },
              ].map(({ name, role, desc }) => (
                <div key={name} className="card text-center">
                  <h3 className="font-display text-eatery-dark text-xl font-semibold mb-1">{name}</h3>
                  <p className="font-accent text-eatery-gold text-sm mb-4">{role}</p>
                  <p className="text-eatery-brown/80 font-body text-sm leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}