const compactFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 6,
})

const rateFormatter = new Intl.NumberFormat('en-US', {
  maximumSignificantDigits: 6,
})

const fiatFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
})

export function formatAmount(value: number): string {
  if (!Number.isFinite(value)) return '0'
  if (value === 0) return '0'

  if (value >= 1_000_000) {
    return new Intl.NumberFormat('en-US', {
      notation: 'compact',
      maximumFractionDigits: 2,
    }).format(value)
  }

  if (value < 0.000001) {
    return value.toExponential(4)
  }

  return compactFormatter.format(value)
}

export function formatRate(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '—'
  return rateFormatter.format(value)
}

export function formatUsd(value: number): string {
  return fiatFormatter.format(value)
}

export function parseAmountInput(raw: string): number | null {
  const trimmed = raw.trim()
  if (!trimmed) return null

  const normalized = trimmed.replace(/,/g, '')
  if (!/^\d*\.?\d+$/.test(normalized)) return null

  const parsed = Number(normalized)
  return Number.isFinite(parsed) ? parsed : null
}
