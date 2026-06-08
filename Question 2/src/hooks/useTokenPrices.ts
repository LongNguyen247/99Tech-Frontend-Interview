import { useEffect, useState } from 'react'
import { PRICES_URL } from '../constants'
import type { PriceEntry, Token } from '../types/token'
import { normalizeTokens } from '../utils/tokens'

type TokenPricesState = {
  tokens: Token[]
  loading: boolean
  error: string | null
}

export function useTokenPrices(): TokenPricesState {
  const [tokens, setTokens] = useState<Token[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    async function loadPrices() {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(PRICES_URL)

        if (!response.ok) {
          throw new Error(`Price feed unavailable (${response.status})`)
        }

        const data = (await response.json()) as PriceEntry[]
        const normalized = normalizeTokens(data)

        if (!cancelled) {
          if (normalized.length === 0) {
            setError('No tokens with valid prices were returned.')
            setTokens([])
          } else {
            setTokens(normalized)
          }
        }
      } catch (err) {
        if (!cancelled) {
          const message =
            err instanceof Error ? err.message : 'Unable to load token prices.'
          setError(message)
          setTokens([])
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    loadPrices()

    return () => {
      cancelled = true
    }
  }, [])

  return { tokens, loading, error }
}
