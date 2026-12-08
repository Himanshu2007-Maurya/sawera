
import { useState } from 'react'

import Button from '../components/Button'
import InputField from '../components/InputField'
import Card from '../components/Card'
import DataTable from '../components/DataTable'

import {
  LoadingState,
  EmptyState,
  ErrorState,
} from '../components/UIState'

function ComponentsPreview() {
  const [name, setName] = useState('')
  const [showError, setShowError] = useState(false)

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'crop', label: 'Crop Name' },
    { key: 'quantity', label: 'Quantity' },
  ]

  const data = [
    { id: 1, crop: 'Wheat', quantity: '500 kg' },
    { id: 2, crop: 'Rice', quantity: '300 kg' },
  ]

  return (
    <div style={{ padding: '32px', display: 'grid', gap: '24px' }}>
      <h1>SAWERA Components Preview</h1>

      <Card title="Buttons">
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Button onClick={() => alert('Primary button works!')}>
            Primary Button
          </Button>

          <Button variant="secondary">
            Secondary Button
          </Button>

          <Button disabled>
            Disabled Button
          </Button>
        </div>
      </Card>

      <Card title="Input Field">
        <InputField
          label="Your Name"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
          required
        />
        <p>Hello, {name || 'User'}!</p>
      </Card>

      <Card title="Data Table">
        <DataTable columns={columns} data={data} />
      </Card>

      <Card title="Loading State">
        <LoadingState message="Loading crop information..." />
      </Card>

      <Card title="Empty State">
        <EmptyState
          title="No crop records"
          message="Your crop records will appear here."
        />
      </Card>

      <Card title="Error State">
        <ErrorState
          title="Unable to load data"
          message="Please check your connection."
          onRetry={() => setShowError(!showError)}
        />
        <p>{showError ? 'Retry clicked!' : 'Waiting for retry...'}</p>
      </Card>
    </div>
  )
}

export default ComponentsPreview
