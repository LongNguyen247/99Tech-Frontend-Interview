import { SwapCard } from './components/SwapCard'
import { useTokenPrices } from './hooks/useTokenPrices'
import './App.css'

function App() {
  const { tokens, loading, error } = useTokenPrices()

  return (
    <main className="app">
      <div className="app__backdrop" aria-hidden="true" />

      {loading && (
        <section className="state-card" aria-live="polite">
          <div className="state-card__spinner" />
          <h1>Loading prices…</h1>
          <p>Fetching the latest token quotes</p>
        </section>
      )}

      {!loading && error && (
        <section className="state-card state-card--error" role="alert">
          <h1>Unable to load prices</h1>
          <p>{error}</p>
          <p className="state-card__hint">
            Swaps need live prices from the interview API. Check your connection and refresh.
          </p>
        </section>
      )}

      {!loading && !error && tokens.length > 0 && <SwapCard tokens={tokens} />}
    </main>
  )
}

export default App
