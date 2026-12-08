
import { Link } from 'react-router-dom'
import '../App.css'

const portals = [
  {
    icon: '🌾',
    title: 'Farmer Portal',
    description: 'Manage crop residue and find nearby services.',
    action: 'Explore Farmer Portal',
    path: '/farmer',
    image: '/images/farmer.jpg',
  },
  {
    icon: '🚜',
    title: 'Contractor Portal',
    description: 'Provide machinery and residue management services.',
    action: 'Explore Contractor Portal',
    path: '/contractor',
    image: '/images/contractor.jpg',
  },
  {
    icon: '🏭',
    title: 'Buyer Portal',
    description: 'Discover and purchase agricultural residue.',
    action: 'Explore Buyer Portal',
    path: '/buyer',
    image: '/images/buyer.jpg',
  },
  {
    icon: '🔥',
    title: 'Fire Department',
    description: 'Monitor crop-fire alerts and incidents.',
    action: 'Explore Fire Portal',
    path: '/fire-department',
    image: '/images/fire.jpg',
  },
]

function Home() {
  return (
    <div className="home-page">
      {/* Navbar */}
      <header className="navbar">
        <Link to="/" className="logo">
          SAWERA
        </Link>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#portals">Portals</a>
        </nav>

        <Link to="/farmer" className="nav-button">
          Get Started
        </Link>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-tag">
            Sustainable Agriculture Platform
          </span>

          <h1>
            Turning Crop Residue Into New Opportunities.
          </h1>

          <p>
            SAWERA connects farmers, contractors, industries and
            fire departments to promote sustainable agricultural
            residue management and reduce crop burning.
          </p>

          <div className="hero-buttons">
            <Link to="/farmer" className="primary-button">
              Explore Platform →
            </Link>

            <a href="#about" className="secondary-button">
              Learn More
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src="/images/hero-field.jpg"
            alt="Green agricultural field"
            className="hero-image"
          />

          <div className="visual-label">
            <span>♻️</span>
            <div>
              <strong>Waste to Wealth</strong>
              <small>Building a sustainable future</small>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
  <div className="section-heading">
    <span>ABOUT SAWERA</span>

    <h2>From Crop Waste to New Value</h2>

    <p>
      SAWERA connects farmers, contractors and industries
      to turn agricultural residue into useful resources
      and support a cleaner environment.
    </p>
  </div>
</section>

      {/* Portal Cards Section */}
      <section className="portals-section" id="portals">
        <div className="section-heading">
          <span>OUR PORTALS</span>
          <h2>One Platform, Multiple Solutions</h2>
          <p>
            Choose your portal and become part of a sustainable
            agricultural ecosystem.
          </p>
        </div>

        <div className="portal-grid">
          {portals.map((portal) => (
            <article className="portal-card" key={portal.title}>
              <img
                src={portal.image}
                alt={portal.title}
                className="portal-image"
              />

              <div className="portal-card-content">
                <div className="portal-icon">
                  {portal.icon}
                </div>

                <h3>{portal.title}</h3>

                <p>{portal.description}</p>

                <Link to={portal.path} className="portal-link">
                  {portal.action} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h3>SAWERA</h3>
        <p>
          Turning agricultural residue into opportunities for a
          cleaner and greener future.
        </p>
        <span>© 2026 SAWERA. All rights reserved.</span>
      </footer>
    </div>
  )
}

export default Home
