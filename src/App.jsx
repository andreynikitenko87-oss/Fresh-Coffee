import React from 'react'
import './App.css'

const menuItems = [
  { name: 'Espresso', description: 'A bold, clean shot with deep roasted flavor.', price: '$2.50' },
  { name: 'Cappuccino', description: 'Espresso, steamed milk, and a soft foam finish.', price: '$3.50' },
  { name: 'Latte', description: 'Smooth espresso blended with creamy steamed milk.', price: '$4.00' },
  { name: 'Americano', description: 'Espresso lengthened with hot water for a mellow sip.', price: '$2.75' }
]

function App() {
  return (
    <>
      <header>
        <nav>
          <a className="logo" href="#home">Fresh Coffee</a>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <section id="home" className="hero">
          <p className="eyebrow">Local coffee shop website</p>
          <h1>Fresh Coffee</h1>
          <p>The freshest coffee experience in town, brewed for slow mornings and busy afternoons.</p>
          <a className="btn" href="#menu">View Menu</a>
        </section>

        <section id="about">
          <h2>About Us</h2>
          <p>
            Fresh Coffee serves carefully selected beans, roasted in small batches and brewed with care.
            This local project is ready for menu updates, photos, ordering features, or a full cafe website.
          </p>
        </section>

        <section id="menu" className="section-muted">
          <h2>Our Menu</h2>
          <div className="menu-grid">
            {menuItems.map((item) => (
              <article className="menu-card" key={item.name}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
                <strong>{item.price}</strong>
              </article>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <div className="contact-card">
            <p>123 Coffee Street, City, State 12345</p>
            <p><a href="tel:+11234567890">(123) 456-7890</a></p>
            <p><a href="mailto:info@freshcoffee.com">info@freshcoffee.com</a></p>
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; 2026 Fresh Coffee. All rights reserved.</p>
      </footer>
    </>
  )
}

export default App
