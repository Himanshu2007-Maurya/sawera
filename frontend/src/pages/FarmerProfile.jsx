
import { useState } from 'react'
import './FarmerProfile.css'

function FarmerProfile() {
  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    phone: '',
    village: '',
    district: '',
    state: '',
    farmSize: '',
    primaryCrop: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Profile details saved successfully!')
  }

  return (
    <div className="farmer-profile-page">

      <div className="profile-header">
        <h1>My Profile</h1>
        <p>View and manage your personal and farm information.</p>
      </div>

      <div className="profile-card">

        <div className="profile-card-header">
          <div className="profile-avatar">👨‍🌾</div>
          <div>
            <h2>Farmer Information</h2>
            <p>Update your details below.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <h3>Personal Information</h3>

          <div className="profile-form-grid">

            <div className="profile-form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={profile.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="profile-form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={profile.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="profile-form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                pattern="[0-9]{10}"
                maxLength="10"
                value={profile.phone}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <h3>Address Information</h3>

          <div className="profile-form-grid">

            <div className="profile-form-group">
              <label>Village</label>
              <input
                type="text"
                name="village"
                placeholder="Enter village name"
                value={profile.village}
                onChange={handleChange}
                required
              />
            </div>

            <div className="profile-form-group">
              <label>District</label>
              <input
                type="text"
                name="district"
                placeholder="Enter district"
                value={profile.district}
                onChange={handleChange}
                required
              />
            </div>

            <div className="profile-form-group">
              <label>State</label>
              <input
                type="text"
                name="state"
                placeholder="Enter state"
                value={profile.state}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <h3>Farm Information</h3>

          <div className="profile-form-grid">

            <div className="profile-form-group">
              <label>Farm Size (in acres)</label>
              <input
                type="number"
                name="farmSize"
                placeholder="Enter farm size"
                min="0.01"
                step="0.01"
                value={profile.farmSize}
                onChange={handleChange}
                required
              />
            </div>

            <div className="profile-form-group">
              <label>Primary Crop</label>
              <select
                name="primaryCrop"
                value={profile.primaryCrop}
                onChange={handleChange}
                required
              >
                <option value="">Select primary crop</option>
                <option value="Wheat">Wheat</option>
                <option value="Rice">Rice</option>
                <option value="Sugarcane">Sugarcane</option>
                <option value="Maize">Maize</option>
                <option value="Other">Other</option>
              </select>
            </div>

          </div>

          <button type="submit" className="profile-save-btn">
            Save Profile
          </button>

        </form>
      </div>
    </div>
  )
}

export default FarmerProfile
