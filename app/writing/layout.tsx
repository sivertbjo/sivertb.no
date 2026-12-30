import Link from 'next/link'
import type { ReactNode } from 'react'
import { Dot } from '../dot'

export default function WritingLayout({ children }: { children: ReactNode }) {
  return (
    <main>
      <Dot />
      <article className="post">{children}</article>
      <footer>
        <Link className="link" href="/">
          Sivert Bjørnerås
        </Link>
      </footer>
    </main>
  )
}
