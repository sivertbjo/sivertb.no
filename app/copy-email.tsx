'use client'

import { useEffect, useState } from 'react'

export function CopyEmail({ address }: { address: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${address}`
    }
  }

  // Both labels share one grid cell, so swapping them never moves the layout.
  return (
    <>
      <button
        type="button"
        className="copy"
        data-copied={copied}
        onClick={copy}
        aria-label={`Copy ${address}`}
      >
        <span className="link">{address}</span>
        <span aria-hidden="true">Copied</span>
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </>
  )
}
