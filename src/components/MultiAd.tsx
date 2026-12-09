'use client'

import { useEffect, useRef } from 'react'

interface MultiAdProps {
  position: 'top' | 'middle' | 'sidebar' | 'bottom' | 'in-article'
  className?: string
}

declare global {
  interface Window { adsbygoogle: Record<string, unknown>[] }
}

const SLOTS: Record<string, string> = {
  top: '1982393284',
  middle: '7043148278',
  sidebar: '1982393284',
  bottom: '7043148278',
  'in-article': '1982393284',
}

export default function MultiAd({ position, className = '' }: MultiAdProps) {
  const pushed = useRef(false)

  useEffect(() => {
    if (!pushed.current) {
      try {
        ;(window.adsbygoogle = window.adsbygoogle || []).push({})
      } catch {}
      pushed.current = true
    }
  }, [])

  return (
    <div className={`ad-container ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-6549371812887411"
        data-ad-slot={SLOTS[position]}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  )
}
