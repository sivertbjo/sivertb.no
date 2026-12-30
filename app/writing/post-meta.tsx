'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'

const DAY = 86_400_000

function ago(date: string): string {
  const now = new Date()
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  const days = Math.floor((today - Date.parse(date)) / DAY)
  if (days < 1) return 'today'
  if (days < 30) return `${days}d ago`
  if (days < 365) return `${Math.floor(days / 30.44) || 1}mo ago`
  return `${Math.floor(days / 365.25) || 1}y ago`
}

const subscribe = () => () => {}

/** Line under a post title. `date` is YYYY-MM-DD. */
export function PostMeta({ date }: { date: string }) {
  // Pages are static, so the age is worked out in the browser to stay correct.
  const age = useSyncExternalStore(
    subscribe,
    () => ago(date),
    () => null,
  )
  const label = new Date(date).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })

  return (
    <p className="meta muted">
      <Link href="/">@sivertbjo</Link> | <time dateTime={date}>{label}</time>
      {age && ` (${age})`}
    </p>
  )
}
