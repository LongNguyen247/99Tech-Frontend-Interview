import { TOKEN_ICON_BASE } from '../constants'
import type { PriceEntry, Token } from '../types/token'

function isValidPrice(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

export function getLocalTokenIconUrl(currency: string): string {
  const filename = TOKEN_ICON_ALIASES[currency] ?? currency
  return `/tokens/${encodeURIComponent(filename)}.svg`
}

export function getTokenIconUrl(currency: string): string {
  const filename = TOKEN_ICON_ALIASES[currency] ?? currency
  return `${TOKEN_ICON_BASE}/${encodeURIComponent(filename)}.svg`
}

/** Switcheo icon filenames don't always match API currency codes */
const TOKEN_ICON_ALIASES: Record<string, string> = {
  STEVMOS: 'stEVMOS',
  STOSMO: 'stOSMO',
  STATOM: 'stATOM',
  STLUNA: 'stLUNA',
  RATOM: 'rATOM',
}

/**
 * API returns duplicate currencies with different timestamps.
 * Keep the latest quote per symbol so selectors stay stable.
 */
export function normalizeTokens(entries: PriceEntry[]): Token[] {
  const latestByCurrency = new Map<string, PriceEntry>()

  for (const entry of entries) {
    if (!entry.currency || !isValidPrice(entry.price)) continue

    const existing = latestByCurrency.get(entry.currency)
    if (!existing || new Date(entry.date).getTime() >= new Date(existing.date).getTime()) {
      latestByCurrency.set(entry.currency, entry)
    }
  }

  return Array.from(latestByCurrency.values())
    .map(({ currency, price }) => ({
      currency,
      price,
      image: getLocalTokenIconUrl(currency),
    }))
    .sort((a, b) => a.currency.localeCompare(b.currency))
}

export function findToken(tokens: Token[], currency: string | null): Token | undefined {
  if (!currency) return undefined
  return tokens.find((token) => token.currency === currency)
}
