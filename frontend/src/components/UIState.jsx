
import './UIState.css'

export function LoadingState({ message = 'Loading...' }) {
  return (
    <div className="ui-state">
      <div className="loading-spinner"></div>
      <p>{message}</p>
    </div>
  )
}

export function EmptyState({
  title = 'No data available',
  message = 'There is nothing to display right now.',
}) {
  return (
    <div className="ui-state">
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  )
}

export function ErrorState({
  title = 'Something went wrong',
  message = 'Please try again later.',
  onRetry,
}) {
  return (
    <div className="ui-state error-state">
      <h3>{title}</h3>
      <p>{message}</p>

      {onRetry && (
        <button className="retry-button" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  )
}
