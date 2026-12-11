
import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Farmer.css'

function Farmer() {
  const [stats, setStats] = useState({
  cropResidue: 0,
  contractors: 0,
  requests: 0,
  environmentalImpact: 0,
})
const [recentResidues, setRecentResidues] = useState([
  {
    id: 1,
    crop: 'Wheat',
    type: 'Straw',
    quantity: 25,
    unit: 'Quintal',
    location: 'Greater Noida',
  },
  {
    id: 2,
    crop: 'Rice',
    type: 'Rice Husk',
    quantity: 15,
    unit: 'Quintal',
    location: 'Dadri',
  },
])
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

          <Link to="/farmer/crop-residue">🌱 My Crop Residue</Link>

          <Link to="/farmer">
            🚜 Find Contractors
          </Link>

          <Link to="/farmer">
            📋 My Requests
          </Link>

         <Link to="/farmer/profile">
  My Profile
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
              <strong className="farmer-stat-number">
  {stats.cropResidue}
</strong>
              <h3>My Crop Residue</h3>
              <p>Manage your agricultural residue</p>
            </div>

            <div className="farmer-stat-card">
              <span>🚜</span>
              <strong className="farmer-stat-number">
  {stats.contractors}
</strong>
              <h3>Contractors</h3>
              <p>Find nearby contractors</p>
            </div>

            <div className="farmer-stat-card">
              <span>📋</span>
              <strong className="farmer-stat-number">
  {stats.requests}
</strong>
              <h3>My Requests</h3>
              <p>Track your service requests</p>
            </div>

            <div className="farmer-stat-card">
              <span>🌍</span>
              <strong className="farmer-stat-number">
  {stats.environmentalImpact} kg
</strong>
              <h3>Environmental Impact</h3>
              <p>Support sustainable farming</p>
            </div>

          </div>
          {/* Recent Crop Residue */}

<div className="recent-residue-section">

  <h2>Recent Crop Residue</h2>

  <div className="recent-residue-list">

    {recentResidues.map((residue) => (
      <div className="recent-residue-card" key={residue.id}>

        <div>
          <h3>{residue.crop}</h3>
          <p>{residue.type}</p>
        </div>

        <div>
          <strong>
            {residue.quantity} {residue.unit}
          </strong>
          <p>📍 {residue.location}</p>
        </div>

      </div>
    ))}

  </div>

</div>
{/* Quick Actions */}

<div className="farmer-quick-actions">

  <h2>Quick Actions</h2>

  <div className="quick-action-grid">

    <Link to="/farmer/crop-residue" className="quick-action-card">
      <span>🌾</span>
      <h3>Add Crop Residue</h3>
      <p>Register your agricultural residue</p>
    </Link>

    <Link to="/farmer/profile" className="quick-action-card">
      <span>👨‍🌾</span>
      <h3>Update Profile</h3>
      <p>Manage your personal information</p>
    </Link>

    <Link to="/farmer" className="quick-action-card">
      <span>🚜</span>
      <h3>Find Contractors</h3>
      <p>Explore contractor services</p>
    </Link>

  </div>

</div>

        </section>

      </main>

    </div>
  )
}

export default Farmer
