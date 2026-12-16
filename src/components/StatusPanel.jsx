function StatusPanel({ isLoading, error, onRetry }) {
  if (isLoading) {
    return <div className="status-panel" role="status"><span className="spinner" aria-hidden="true" /> Загружаем напитки...</div>
  }

  if (error) {
    return (
      <div className="status-panel status-error" role="alert">
        <p>{error}</p>
        {onRetry && <button className="button button-outline" type="button" onClick={onRetry}>Повторить загрузку</button>}
      </div>
    )
  }

  return null
}

export default StatusPanel
