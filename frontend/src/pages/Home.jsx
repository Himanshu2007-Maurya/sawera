
import { Link } from 'react-router-dom'
import '../App.css'

const portals = [
  {
    icon: '🌾',
    title: 'Farmer Portal',
    description: 'Manage crop residue and find nearby services.',
    action: 'Explore Farmer Portal',
    path: '/farmer',
  },
  {
    icon: '🚜',
    title: 'Contractor Portal',
    description: 'Provide machinery and residue management services.',
    action: 'Explore Contractor Portal',
    path: '/contractor',
  },
  {
    icon: '🏭',
    title: 'Buyer Portal',
    description: 'Discover and purchase agricultural residue.',
    action: 'Explore Buyer Portal',
    path: '/buyer',
  },
  {
    icon: '🔥',
    title: 'Fire Department',
    description: 'Monitor crop-fire alerts and incidents.',
    action: 'Explore Fire Portal',
    path: '/fire-department',
  },
]

function Home() {
  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="/">
          <span className="brand-icon">🌱</span>
          <span>SAWERA</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#portals">Portals</a>
        </nav>

        <a className="login-btn" href="#portals">
          Get Started
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              SMART AGRICULTURE • SUSTAINABLE FUTURE
            </span>

            <h1>
              Turning Crop Residue Into
              <span> New Opportunities.</span>
            </h1>

            <p>
              SAWERA connects farmers, service providers, industries and
              authorities to build a smarter and cleaner agricultural
              ecosystem.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#portals">
                Explore Portals →
              </a>
              <a className="secondary-btn" href="#about">
                Learn More
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-circle">🌾</div>
            <div className="visual-label">
              <span>♻️</span>
              <div>
                <strong>Waste to Wealth</strong>
                <small>Building a sustainable future</small>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <span className="section-tag">ABOUT SAWERA</span>
          <h2>A Smarter Way to Manage Crop Residue</h2>
          <p>
            Our platform aims to reduce agricultural waste, support farmers
            and connect crop residue with useful industries.
          </p>
        </section>

        <section className="portals-section" id="portals">
          <div className="section-heading">
            <div>
              <span className="section-tag">OUR ECOSYSTEM</span>
              <h2>Explore Our Portals</h2>
            </div>
            <p>One platform. Multiple solutions.</p>
          </div>

          <div className="portal-grid">
            {portals.map((portal) => (
              <article className="portal-card" key={portal.title}>
                <div className="portal-icon">{portal.icon}</div>
                <h3>{portal.title}</h3>
                <p>{portal.description}</p>
                <Link to={portal.path}>
                  {portal.action} →
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">🌱 SAWERA</a>
        <p>Building a sustainable agricultural future.</p>
        <small>© 2026 SAWERA Project</small>
      </footer>
    </div>
  )
}

export default Home
