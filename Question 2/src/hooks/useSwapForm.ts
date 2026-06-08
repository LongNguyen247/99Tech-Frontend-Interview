import { useCallback, useMemo, useState } from 'react'
import { MAX_SWAP_AMOUNT, SUBMIT_DELAY_MS } from '../constants'
import type { FormMessage, SwapFormStatus, Token } from '../types/token'
import { formatAmount, parseAmountInput } from '../utils/format'
import { findToken } from '../utils/tokens'

type UseSwapFormOptions = {
  tokens: Token[]
}

type UseSwapFormResult = {
  fromCurrency: string
  toCurrency: string
  amountInput: string
  receiveAmount: number | null
  exchangeRate: number | null
  status: SwapFormStatus
  message: FormMessage | null
  canSubmit: boolean
  setFromCurrency: (currency: string) => void
  setToCurrency: (currency: string) => void
  setAmountInput: (value: string) => void
  swapDirection: () => void
  submitSwap: () => Promise<void>
  resetSuccess: () => void
}

export function useSwapForm({ tokens }: UseSwapFormOptions): UseSwapFormResult {
  const [fromCurrency, setFromCurrency] = useState('')
  const [toCurrency, setToCurrency] = useState('')
  const [amountInput, setAmountInput] = useState('')
  const [status, setStatus] = useState<SwapFormStatus>('idle')

  const fromToken = useMemo(
    () => findToken(tokens, fromCurrency),
    [tokens, fromCurrency],
  )
  const toToken = useMemo(
    () => findToken(tokens, toCurrency),
    [tokens, toCurrency],
  )

  const parsedAmount = useMemo(() => parseAmountInput(amountInput), [amountInput])

  const exchangeRate = useMemo(() => {
    if (!fromToken || !toToken) return null
    return fromToken.price / toToken.price
  }, [fromToken, toToken])

  const receiveAmount = useMemo(() => {
    if (parsedAmount === null || exchangeRate === null) return null
    return parsedAmount * exchangeRate
  }, [parsedAmount, exchangeRate])

  const validationMessage = useMemo((): FormMessage | null => {
    if (status === 'success') {
      return { type: 'success', text: 'Swap completed successfully' }
    }

    if (!fromCurrency || !toCurrency) {
      return { type: 'info', text: 'Select two different currencies' }
    }

    if (fromCurrency === toCurrency) {
      return { type: 'error', text: 'Select two different currencies' }
    }

    if (!fromToken || !toToken) {
      return { type: 'error', text: 'Price unavailable for this token' }
    }

    if (!amountInput.trim()) {
      return { type: 'info', text: 'Enter an amount to continue' }
    }

    if (parsedAmount === null) {
      return { type: 'error', text: 'Enter a valid numeric amount' }
    }

    if (parsedAmount <= 0) {
      return { type: 'error', text: 'Amount must be greater than 0' }
    }

    if (parsedAmount > MAX_SWAP_AMOUNT) {
      return {
        type: 'error',
        text: `Amount cannot exceed ${formatAmount(MAX_SWAP_AMOUNT)}`,
      }
    }

    return null
  }, [
    amountInput,
    fromCurrency,
    fromToken,
    parsedAmount,
    status,
    toCurrency,
    toToken,
  ])

  const canSubmit =
    status !== 'loading' &&
    status !== 'success' &&
    Boolean(fromToken && toToken && fromCurrency !== toCurrency) &&
    parsedAmount !== null &&
    parsedAmount > 0 &&
    parsedAmount <= MAX_SWAP_AMOUNT

  const swapDirection = useCallback(() => {
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    setStatus('idle')
  }, [fromCurrency, toCurrency])

  const submitSwap = useCallback(async () => {
    if (!canSubmit) return

    setStatus('loading')

    // Mock backend — real app would POST swap intent and handle slippage/receipt
    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, SUBMIT_DELAY_MS)
    })

    setStatus('success')
  }, [canSubmit])

  const resetSuccess = useCallback(() => {
    setStatus('idle')
    setAmountInput('')
  }, [])

  return {
    fromCurrency,
    toCurrency,
    amountInput,
    receiveAmount,
    exchangeRate,
    status,
    message: validationMessage,
    canSubmit,
    setFromCurrency,
    setToCurrency,
    setAmountInput,
    swapDirection,
    submitSwap,
    resetSuccess,
  }
}
