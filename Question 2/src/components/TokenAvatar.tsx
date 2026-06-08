import { useState } from 'react'
import { getLocalTokenIconUrl, getTokenIconUrl } from '../utils/tokens'
import './TokenAvatar.css'

type TokenAvatarProps = {
  currency: string
  image?: string
  size?: 'sm' | 'md'
}

export function TokenAvatar({ currency, image, size = 'md' }: TokenAvatarProps) {
  const [src, setSrc] = useState(image ?? getLocalTokenIconUrl(currency))
  const [showFallback, setShowFallback] = useState(false)

  if (showFallback) {
    return (
      <span className={`token-avatar token-avatar--fallback token-avatar--${size}`}>
        {currency.slice(0, 2).toUpperCase()}
      </span>
    )
  }

  return (
    <img
      className={`token-avatar token-avatar--${size}`}
      src={src}
      alt=""
      loading="lazy"
      onError={() => {
        if (src.includes('/tokens/')) {
          setSrc(getTokenIconUrl(currency))
          return
        }
        setShowFallback(true)
      }}
    />
  )
}
