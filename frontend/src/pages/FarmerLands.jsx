
import { useState } from 'react'
import './FarmerLands.css'

const demoLands = [
  {
    id: 1,
    name: 'Wheat Farm',
    village: 'Greater Noida',
    district: 'Gautam Buddha Nagar',
    area: 2.5,
    crop: 'Wheat',
    ownership: 'Owner',
  },
  {
    id: 2,
    name: 'Rice Field',
    village: 'Dadri',
    district: 'Gautam Buddha Nagar',
    area: 1.8,
    crop: 'Rice',
    ownership: 'Owner',
  },
]

function FarmerLands() {
  const [lands] = useState(demoLands)

  return (
    <div className="farmer-lands-page">
      <div className="lands-header">
        <div>
          <h1>My Land Records</h1>
          <p>View your registered agricultural land details.</p>
        </div>

        <span className="lands-count">
          {lands.length} Land Parcels
        </span>
      </div>

      <div className="lands-summary">
        <div className="land-summary-card">
          <span>Total Land</span>
          <h2>
            {lands.reduce((total, land) => total + land.area, 0)} Acres
          </h2>
        </div>

        <div className="land-summary-card">
          <span>Registered Parcels</span>
          <h2>{lands.length}</h2>
        </div>
      </div>

      <section className="lands-list-section">
        <h2>Registered Lands</h2>

        {lands.length === 0 ? (
          <div className="lands-empty">
            <h3>No land records found</h3>
            <p>Your registered land details will appear here.</p>
          </div>
        ) : (
          <div className="lands-grid">
            {lands.map((land) => (
              <article className="land-card" key={land.id}>
                <div className="land-card-header">
                  <h3>{land.name}</h3>
                  <span className="ownership-badge">
                    {land.ownership}
                  </span>
                </div>

                <p className="land-location">
                  {land.village}, {land.district}
                </p>

                <div className="land-details">
                  <div>
                    <span>Land Area</span>
                    <strong>{land.area} Acres</strong>
                  </div>

                  <div>
                    <span>Primary Crop</span>
                    <strong>{land.crop}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <p className="demo-data-note">
        Note: These are sample records for demonstration.
        Actual land records will be loaded from the backend API.
      </p>
    </div>
  )
}

export default FarmerLands
