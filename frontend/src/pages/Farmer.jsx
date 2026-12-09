
import { Link } from 'react-router-dom'
import './Farmer.css'

function Farmer() {
  return (
    <div className="farmer-dashboard">

      {/* Sidebar */}
      <aside className="farmer-sidebar">

        <h2>🌾 SAWERA</h2>

        <p className="sidebar-label">FARMER MENU</p>

        <nav>
          <Link to="/farmer" className="active">
            🏠 Dashboard
          </Link>

          <Link to="/farmer">
            🌱 My Crop Residue
          </Link>

          <Link to="/farmer">
            🚜 Find Contractors
          </Link>

          <Link to="/farmer">
            📋 My Requests
          </Link>

          <Link to="/farmer">
            👤 My Profile
          </Link>
        </nav>

        <Link to="/" className="sidebar-home">
          ← Back to Home
        </Link>

      </aside>

      {/* Main Content */}
      <main className="farmer-main">

        <header className="farmer-header">
          <div>
            <h1>Farmer Dashboard</h1>
            <p>Welcome to your SAWERA Farmer Portal!</p>
          </div>

          <div className="farmer-user">
            🌾 Farmer
          </div>
        </header>

        {/* Dashboard Content */}
        <section className="farmer-content">

          <div className="farmer-welcome">
            <h2>Welcome, Farmer! 🌱</h2>
            <p>
              Manage your crop residue, connect with contractors
              and contribute towards a cleaner environment.
            </p>
          </div>

          <h2>Dashboard Overview</h2>

          <div className="farmer-stats">

            <div className="farmer-stat-card">
              <span>🌾</span>
              <h3>My Crop Residue</h3>
              <p>Manage your agricultural residue</p>
            </div>

            <div className="farmer-stat-card">
              <span>🚜</span>
              <h3>Contractors</h3>
              <p>Find nearby contractors</p>
            </div>

            <div className="farmer-stat-card">
              <span>📋</span>
              <h3>My Requests</h3>
              <p>Track your service requests</p>
            </div>

            <div className="farmer-stat-card">
              <span>🌍</span>
              <h3>Environmental Impact</h3>
              <p>Support sustainable farming</p>
            </div>

          </div>

        </section>

      </main>

    </div>
  )
}

export default Farmer
