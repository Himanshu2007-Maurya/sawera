
import { useState } from 'react'
import './CropResidue.css'

function CropResidue() {
  const [formData, setFormData] = useState({
    cropName: '',
    residueType: '',
    quantity: '',
    unit: 'Quintal',
    location: '',
  })

  const [residues, setResidues] = useState([])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newResidue = {
      ...formData,
      id: Date.now(),
    }

    setResidues((previous) => [...previous, newResidue])

    setFormData({
      cropName: '',
      residueType: '',
      quantity: '',
      unit: 'Quintal',
      location: '',
    })
  }

  return (
    <div className="residue-page">
      <div className="residue-header">
        <div>
          <h1>My Crop Residue</h1>
          <p>Add and manage your agricultural crop residue.</p>
        </div>
      </div>

      <section className="residue-form-card">
        <h2>+ Add New Crop Residue</h2>

        <form onSubmit={handleSubmit}>
          <div className="residue-form-grid">
            <div className="residue-form-group">
              <label>Crop Name</label>
              <input
                type="text"
                name="cropName"
                placeholder="e.g. Wheat, Rice"
                value={formData.cropName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="residue-form-group">
              <label>Residue Type</label>
              <select
                name="residueType"
                value={formData.residueType}
                onChange={handleChange}
                required
              >
                <option value="">Select residue type</option>
                <option value="Straw">Straw</option>
                <option value="Stubble">Stubble</option>
                <option value="Husk">Husk</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="residue-form-group">
              <label>Quantity</label>
              <input
                type="number"
                name="quantity"
                placeholder="Enter quantity"
                min="0.01"
                step="0.01"
                value={formData.quantity}
                onChange={handleChange}
                required
              />
            </div>

            <div className="residue-form-group">
              <label>Unit</label>
              <select
                name="unit"
                value={formData.unit}
                onChange={handleChange}
              >
                <option value="Quintal">Quintal</option>
                <option value="Ton">Ton</option>
                <option value="Kg">Kilogram</option>
              </select>
            </div>

            <div className="residue-form-group full-width">
              <label>Farm Location</label>
              <input
                type="text"
                name="location"
                placeholder="Enter village, district or location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="residue-submit-btn">
            Add Crop Residue
          </button>
        </form>
      </section>

      <section className="residue-list-section">
        <h2>My Residue Records</h2>

        {residues.length === 0 ? (
          <div className="residue-empty">
            <span>🌾</span>
            <h3>No Crop Residue Added Yet</h3>
            <p>Use the form above to add your first crop residue record.</p>
          </div>
        ) : (
          <div className="residue-table-wrapper">
            <table className="residue-table">
              <thead>
                <tr>
                  <th>Crop</th>
                  <th>Residue Type</th>
                  <th>Quantity</th>
                  <th>Location</th>
                </tr>
              </thead>
              <tbody>
                {residues.map((residue) => (
                  <tr key={residue.id}>
                    <td>{residue.cropName}</td>
                    <td>{residue.residueType}</td>
                    <td>{residue.quantity} {residue.unit}</td>
                    <td>{residue.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

export default CropResidue
