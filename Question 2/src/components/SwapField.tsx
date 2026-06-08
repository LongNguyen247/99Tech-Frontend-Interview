import type { ReactNode } from 'react'
import './SwapField.css'

type SwapFieldProps = {
  label: string
  htmlFor?: string
  value?: string
  readOnly?: boolean
  placeholder?: string
  disabled?: boolean
  trailing?: ReactNode
  onChange?: (value: string) => void
}

export function SwapField({
  label,
  htmlFor,
  value = '',
  readOnly = false,
  placeholder,
  disabled = false,
  trailing,
  onChange,
}: SwapFieldProps) {
  return (
    <div className="swap-field">
      <div className="swap-field__header">
        <label className="swap-field__label" htmlFor={htmlFor}>
          {label}
        </label>
        {trailing}
      </div>
      <input
        id={htmlFor}
        className="swap-field__input"
        type="text"
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        value={value}
        readOnly={readOnly}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.value)}
      />
    </div>
  )
}
