export type Token = {
  currency: string
  price: number
  image?: string
}

export type PriceEntry = {
  currency: string
  date: string
  price: number
}

export type SwapFormStatus = 'idle' | 'loading' | 'success'

export type FormMessage = {
  type: 'error' | 'info' | 'success'
  text: string
}
