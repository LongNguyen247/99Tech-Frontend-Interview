import type { Token } from '../types/token'
import { formatUsd } from '../utils/format'
import { TokenAvatar } from './TokenAvatar'
import './TokenSelect.css'

type TokenSelectProps = {
  id: string
  label: string
  value: string
  tokens: Token[]
  excludeCurrency?: string
  disabled?: boolean
  onChange: (currency: string) => void
}

export function TokenSelect({
  id,
  label,
  value,
  tokens,
  excludeCurrency,
  disabled = false,
  onChange,
}: TokenSelectProps) {
  const options = tokens.filter((token) => token.currency !== excludeCurrency)
  const selected = tokens.find((token) => token.currency === value)

  return (
    <div className="token-select">
      <label className="token-select__label" htmlFor={id}>
        {label}
      </label>
      <div className="token-select__control">
        {selected && (
          <TokenAvatar currency={selected.currency} image={selected.image} size="sm" />
        )}
        <select
          id={id}
          className="token-select__input"
          value={value}
          disabled={disabled || options.length === 0}
          onChange={(event) => onChange(event.target.value)}
        >
          <option value="" disabled>
            Select token
          </option>
          {options.map((token) => (
            <option key={token.currency} value={token.currency}>
              {token.currency} · {formatUsd(token.price)}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
