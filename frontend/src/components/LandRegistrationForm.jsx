
import { useState } from 'react'
import Button from './Button'
import InputField from './InputField'
import LandMapPicker from './LandMapPicker'

function LandRegistrationForm({ onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    village: '',
    district: '',
    area: '',
    areaUnit: 'Acres',
    ownership: 'Owner',
    crop: '',
    cropSeason: 'Kharif',
  })

  const [position, setPosition] = useState(null)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!position) {
      setError('Please select your land location on the map.')
      return
    }

    const area = Number(formData.area)

    if (!Number.isFinite(area) || area <= 0) {
      setError('Please enter a valid land area.')
      return
    }

    onSave({
      ...formData,
      area,
      latitude: position.latitude,
      longitude: position.longitude,
    })
  }

  return (
    <form className="land-registration-form" onSubmit={handleSubmit}>
      <h2>Register New Land</h2>
      <p>Enter your agricultural land details below.</p>

      <InputField
        label="Land Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Example: My Wheat Farm"
        required
      />

      <InputField
        label="Village"
        name="village"
        value={formData.village}
        onChange={handleChange}
        placeholder="Enter village name"
        required
      />

      <InputField
        label="District"
        name="district"
        value={formData.district}
        onChange={handleChange}
        placeholder="Enter district name"
        required
      />

      <div className="form-row">
        <InputField
          label="Land Area"
          name="area"
          type="number"
          value={formData.area}
          onChange={handleChange}
          placeholder="Enter area"
          required
        />

        <div className="input-group">
          <label className="input-label" htmlFor="areaUnit">
            Area Unit
          </label>
          <select
            id="areaUnit"
            name="areaUnit"
            className="input-field"
            value={formData.areaUnit}
            onChange={handleChange}
          >
            <option>Acres</option>
            <option>Hectares</option>
            <option>Bigha</option>
          </select>
        </div>
      </div>

      <div className="input-group">
        <label className="input-label" htmlFor="ownership">
          Ownership Type
        </label>
        <select
          id="ownership"
          name="ownership"
          className="input-field"
          value={formData.ownership}
          onChange={handleChange}
        >
          <option>Owner</option>
          <option>Leased</option>
          <option>Shared</option>
        </select>
      </div>

      <InputField
        label="Primary Crop"
        name="crop"
        value={formData.crop}
        onChange={handleChange}
        placeholder="Example: Wheat, Rice, Maize"
        required
      />

      <div className="input-group">
        <label className="input-label" htmlFor="cropSeason">
          Crop Season
        </label>
        <select
          id="cropSeason"
          name="cropSeason"
          className="input-field"
          value={formData.cropSeason}
          onChange={handleChange}
        >
          <option>Kharif</option>
          <option>Rabi</option>
          <option>Zaid</option>
        </select>
      </div>

      <h3>Select Land Location</h3>

      <LandMapPicker
        position={position}
        onPositionChange={setPosition}
      />

      {error && <p className="input-error-text">{error}</p>}

      <div className="form-actions">
        <Button type="submit">Save Land</Button>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}

export default LandRegistrationForm
