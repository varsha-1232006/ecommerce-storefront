export function Loading() {
  return (
    <div className="status-panel">
      <span className="loader"></span>
      <p>Loading products...</p>
    </div>
  );
}
export function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status-panel">
      <div className="status-icon">!</div>
      <h2>Oops! Something went wrong</h2>
      <p>{message}</p>
      {onRetry && (
        <button
          className="button button-dark"
          onClick={onRetry}
        >
          Try again
        </button>
      )}
    </div>
  );
}