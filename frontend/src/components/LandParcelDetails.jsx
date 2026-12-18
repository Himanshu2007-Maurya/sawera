
import Button from './Button'

function LandParcelDetails({ land, onClose }) {
  if (!land) return null

  return (
    <section className="parcel-details">
      <div className="parcel-details-header">
        <div>
          <h2>{land.name}</h2>
          <p>Complete Land Parcel Information</p>
        </div>

        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </div>

      <div className="parcel-details-grid">
        <div>
          <span>Village</span>
          <strong>{land.village}</strong>
        </div>

        <div>
          <span>District</span>
          <strong>{land.district}</strong>
        </div>

        <div>
          <span>Land Area</span>
          <strong>{land.area} {land.areaUnit || 'Acres'}</strong>
        </div>

        <div>
          <span>Ownership</span>
          <strong>{land.ownership}</strong>
        </div>

        <div>
          <span>Primary Crop</span>
          <strong>{land.crop}</strong>
        </div>

        <div>
          <span>Crop Season</span>
          <strong>{land.cropSeason || 'Not specified'}</strong>
        </div>

        <div>
          <span>Latitude</span>
          <strong>{land.latitude ?? 'Not available'}</strong>
        </div>

        <div>
          <span>Longitude</span>
          <strong>{land.longitude ?? 'Not available'}</strong>
        </div>
      </div>
    </section>
  )
}

export default LandParcelDetails
