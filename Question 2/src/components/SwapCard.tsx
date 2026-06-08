import { useEffect, useMemo } from 'react'
import type { FormMessage, Token } from '../types/token'
import { formatAmount, formatRate } from '../utils/format'
import { useSwapForm } from '../hooks/useSwapForm'
import { LoadingButton } from './LoadingButton'
import { SwapButton } from './SwapButton'
import { SwapField } from './SwapField'
import { TokenSelect } from './TokenSelect'
import './SwapCard.css'

type SwapCardProps = {
  tokens: Token[]
}

function FormBanner({ message }: { message: FormMessage | null }) {
  if (!message) return null

  return (
    <p className={`swap-card__message swap-card__message--${message.type}`} role="status">
      {message.text}
    </p>
  )
}

export function SwapCard({ tokens }: SwapCardProps) {
  const {
    fromCurrency,
    toCurrency,
    amountInput,
    receiveAmount,
    exchangeRate,
    status,
    message,
    canSubmit,
    setFromCurrency,
    setToCurrency,
    setAmountInput,
    swapDirection,
    submitSwap,
    resetSuccess,
  } = useSwapForm({ tokens })

  useEffect(() => {
    if (!fromCurrency && tokens[0]) {
      setFromCurrency(tokens[0].currency)
    }
    if (!toCurrency && tokens[1]) {
      setToCurrency(tokens[1].currency)
    }
  }, [fromCurrency, toCurrency, setFromCurrency, setToCurrency, tokens])

  const receiveDisplay = useMemo(() => {
    if (receiveAmount === null) return ''
    return formatAmount(receiveAmount)
  }, [receiveAmount])

  const rateLabel = useMemo(() => {
    if (!fromCurrency || !toCurrency || exchangeRate === null) {
      return 'Select tokens to view rate'
    }
    return `1 ${fromCurrency} ≈ ${formatRate(exchangeRate)} ${toCurrency}`
  }, [exchangeRate, fromCurrency, toCurrency])

  const formDisabled = status === 'loading' || status === 'success'

  return (
    <section className="swap-card" aria-labelledby="swap-title">
      <header className="swap-card__header">
        <h1 id="swap-title">Swap</h1>
        <p>Exchange assets at live market rates</p>
      </header>

      <div className="swap-card__panel swap-card__panel--from">
        <div className="swap-card__row">
          <SwapField
            label="You pay"
            htmlFor="swap-amount"
            value={amountInput}
            placeholder="0.0"
            disabled={formDisabled}
            onChange={setAmountInput}
          />
          <TokenSelect
            id="from-token"
            label="From"
            value={fromCurrency}
            tokens={tokens}
            excludeCurrency={toCurrency}
            disabled={formDisabled}
            onChange={setFromCurrency}
          />
        </div>
      </div>

      <SwapButton
        onClick={swapDirection}
        disabled={formDisabled || !fromCurrency || !toCurrency}
      />

      <div className="swap-card__panel swap-card__panel--to">
        <div className="swap-card__row">
          <SwapField
            label="You receive"
            value={receiveDisplay}
            placeholder="0.0"
            readOnly
          />
          <TokenSelect
            id="to-token"
            label="To"
            value={toCurrency}
            tokens={tokens}
            excludeCurrency={fromCurrency}
            disabled={formDisabled}
            onChange={setToCurrency}
          />
        </div>
      </div>

      <div className="swap-card__rate">
        <span>Exchange rate</span>
        <strong>{rateLabel}</strong>
      </div>

      <FormBanner message={message} />

      {status === 'success' ? (
        <LoadingButton onClick={resetSuccess}>Swap again</LoadingButton>
      ) : (
        <LoadingButton
          loading={status === 'loading'}
          disabled={!canSubmit}
          onClick={() => void submitSwap()}
        >
          Swap
        </LoadingButton>
      )}
    </section>
  )
}
