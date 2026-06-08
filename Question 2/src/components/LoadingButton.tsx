import './LoadingButton.css'

type LoadingButtonProps = {
  children: React.ReactNode
  loading?: boolean
  disabled?: boolean
  onClick?: () => void
}

export function LoadingButton({
  children,
  loading = false,
  disabled = false,
  onClick,
}: LoadingButtonProps) {
  return (
    <button
      type="button"
      className="loading-button"
      disabled={disabled || loading}
      aria-busy={loading}
      onClick={onClick}
    >
      {loading && <span className="loading-button__spinner" aria-hidden="true" />}
      <span className={loading ? 'loading-button__text loading-button__text--hidden' : 'loading-button__text'}>
        {children}
      </span>
      {loading && <span className="loading-button__text">Swapping…</span>}
    </button>
  )
}
