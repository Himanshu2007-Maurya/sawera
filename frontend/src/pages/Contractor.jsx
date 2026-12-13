
import { useState } from 'react'
import './Contractor.css'

function Contractor() {
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('All Locations')
  const [service, setService] = useState('All Services')

  // Sample Contractor Data
  const contractors = [
    {
      id: 1,
      name: 'Green Harvest Services',
      location: 'Greater Noida',
      service: 'Crop Harvesting',
      rating: 4.8,
      price: '₹1,500 / acre',
      icon: '🚜',
    },
    {
      id: 2,
      name: 'Eco Residue Solutions',
      location: 'Dadri',
      service: 'Residue Collection',
      rating: 4.5,
      price: '₹1,200 / acre',
      icon: '🌱',
    },
    {
      id: 3,
      name: 'Agri Machinery Hub',
      location: 'Ghaziabad',
      service: 'Machinery Rental',
      rating: 4.6,
      price: '₹1,000 / day',
      icon: '🚜',
    },
    {
      id: 4,
      name: 'Smart Farming Services',
      location: 'Greater Noida',
      service: 'Residue Collection',
      rating: 4.7,
      price: '₹1,300 / acre',
      icon: '🌾',
    },
  ]

  // Search and Filter Logic
  const filteredContractors = contractors.filter((contractor) => {
    const matchesSearch = contractor.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesLocation =
      location === 'All Locations' ||
      contractor.location === location

    const matchesService =
      service === 'All Services' ||
      contractor.service === service

    return matchesSearch && matchesLocation && matchesService
  })

  return (
    <div className="find-contractors-page">

      {/* Page Header */}
      <div className="contractors-header">
        <h1>Find Contractors 🚜</h1>
        <p>
          Connect with contractors for your agricultural residue
          management needs.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="contractor-search-section">

        <input
          type="text"
          placeholder="Search contractor by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option>All Locations</option>
          <option>Greater Noida</option>
          <option>Dadri</option>
          <option>Ghaziabad</option>
        </select>

        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option>All Services</option>
          <option>Crop Harvesting</option>
          <option>Residue Collection</option>
          <option>Machinery Rental</option>
        </select>

      </div>

      {/* Contractor Listings */}
      <div className="contractor-listings">

        <div className="contractor-listings-header">
          <h2>Available Contractors</h2>
          <p>{filteredContractors.length} contractors found</p>
        </div>

        <div className="contractor-grid">

          {filteredContractors.length > 0 ? (
            filteredContractors.map((contractor) => (

              <div className="contractor-card" key={contractor.id}>

                <div className="contractor-card-icon">
                  {contractor.icon}
                </div>

                <h3>{contractor.name}</h3>

                <p>📍 {contractor.location}</p>

                <p>🛠️ {contractor.service}</p>

                <p>⭐ {contractor.rating} / 5</p>

                <h4>{contractor.price}</h4>

                <button
                  type="button"
                  className="contractor-contact-btn"
                >
                  Contact Contractor
                </button>

              </div>

            ))
          ) : (
            <p className="no-contractors">
              No contractors found. Try changing your search or filters.
            </p>
          )}

        </div>

      </div>

    </div>
  )
}

export default Contractor
