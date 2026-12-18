
import { useState } from 'react'
import './FarmerLands.css'

import Button from '../components/Button'
import LandRegistrationForm from '../components/LandRegistrationForm'
import LandParcelDetails from '../components/LandParcelDetails'

const demoLands = [
  {
    id: 1,
    name: 'Wheat Farm',
    village: 'Greater Noida',
    district: 'Gautam Buddha Nagar',
    area: 2.5,
    areaUnit: 'Acres',
    crop: 'Wheat',
    cropSeason: 'Rabi',
    ownership: 'Owner',
  },
  {
    id: 2,
    name: 'Rice Field',
    village: 'Dadri',
    district: 'Gautam Buddha Nagar',
    area: 1.8,
    areaUnit: 'Acres',
    crop: 'Rice',
    cropSeason: 'Kharif',
    ownership: 'Owner',
  },
]

function FarmerLands() {
  const [lands, setLands] = useState(demoLands)
  const [showForm, setShowForm] = useState(false)
  const [selectedLand, setSelectedLand] = useState(null)

  const units = [...new Set(lands.map((land) => land.areaUnit || 'Acres'))]

  const totalArea =
    units.length === 1
      ? lands.reduce((total, land) => total + Number(land.area), 0)
      : null

  function handleSaveLand(newLand) {
    const landWithId = {
      ...newLand,
      id: Date.now(),
    }

    setLands((previous) => [...previous, landWithId])
    setShowForm(false)
    setSelectedLand(null)
  }

  function handleCancelForm() {
    setShowForm(false)
  }

  return (
    <div className="farmer-lands-page">
      <div className="lands-header">
        <div>
          <h1>My Land Records</h1>
          <p>View and manage your registered agricultural land.</p>
        </div>

        <div className="lands-header-actions">
          <span className="lands-count">
            {lands.length} Land Parcels
          </span>

          <Button onClick={() => {
            setSelectedLand(null)
            setShowForm(true)
          }}>
            + Register New Land
          </Button>
        </div>
      </div>

      <div className="lands-summary">
        <div className="land-summary-card">
          <span>Total Registered Area</span>
          <h2>
            {totalArea !== null
              ? `${Number(totalArea.toFixed(2))} ${units[0]}`
              : 'Mixed Units'}
          </h2>
        </div>

        <div className="land-summary-card">
          <span>Registered Parcels</span>
          <h2>{lands.length}</h2>
        </div>
      </div>

      {showForm && (
        <LandRegistrationForm
          onSave={handleSaveLand}
          onCancel={handleCancelForm}
        />
      )}

      {selectedLand && (
        <LandParcelDetails
          land={selectedLand}
          onClose={() => setSelectedLand(null)}
        />
      )}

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
                    <strong>
                      {land.area} {land.areaUnit || 'Acres'}
                    </strong>
                  </div>

                  <div>
                    <span>Primary Crop</span>
                    <strong>{land.crop}</strong>
                  </div>
                </div>

                <div className="land-card-actions">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setShowForm(false)
                      setSelectedLand(land)
                    }}
                  >
                    View Details
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <p className="demo-data-note">
        Note: Land records are currently stored in frontend demo state.
        They will be connected to the backend API after integration.
      </p>
    </div>
  )
}

export default FarmerLands
