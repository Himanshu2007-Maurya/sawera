
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  useMapEvents,
} from 'react-leaflet'

import 'leaflet/dist/leaflet.css'

function MapClickHandler({ onPositionChange }) {
  useMapEvents({
    click(event) {
      onPositionChange({
        latitude: Number(event.latlng.lat.toFixed(6)),
        longitude: Number(event.latlng.lng.toFixed(6)),
      })
    },
  })

  return null
}

function LandMapPicker({ position, onPositionChange }) {
  const defaultCenter = [20.5937, 78.9629]

  return (
    <div className="land-map-picker">
      <p className="map-instruction">
        Click anywhere on the map to select your land location.
      </p>

      <MapContainer
        center={
          position
            ? [position.latitude, position.longitude]
            : defaultCenter
        }
        zoom={position ? 13 : 5}
        scrollWheelZoom={true}
        className="land-map"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler onPositionChange={onPositionChange} />

        {position && (
          <CircleMarker
            center={[position.latitude, position.longitude]}
            radius={9}
            pathOptions={{
              color: '#174D32',
              fillColor: '#2E7D4F',
              fillOpacity: 0.8,
            }}
          />
        )}
      </MapContainer>

      {position && (
        <div className="map-coordinates">
          <strong>Selected Coordinates</strong>
          <p>Latitude: {position.latitude}</p>
          <p>Longitude: {position.longitude}</p>
        </div>
      )}
    </div>
  )
}

export default LandMapPicker
