import { getLatestRelease, getRoadworks } from '../lib/live'
import { CopyEmail } from './copy-email'
import { Dot } from './dot'

const posts = [
  {
    title: 'Fighting spammers and abuse at eusend',
    href: 'https://eusend.dev/blog/what-happens-when-you-spam-through-eusend',
    date: '2026-11',
    label: 'Nov 2026',
  },
  {
    title: 'Teaching Claude how eusend actually works',
    href: 'https://eusend.dev/blog/teaching-claude-how-eusend-works',
    date: '2026-08',
    label: 'Aug 2026',
  },
  {
    title: 'How eusend keeps your email data in the EU',
    href: 'https://eusend.dev/blog/how-eusend-keeps-your-email-in-the-eu',
    date: '2026-07',
    label: 'Jul 2026',
  },
]

export default async function Home() {
  const [release, roadworks] = await Promise.all([getLatestRelease(), getRoadworks()])

  return (
    <main>
      <header>
        <Dot />
        <h1>Sivert Bjørnerås</h1>
        <p className="muted">Oslo, Norway.</p>
      </header>

      <section>
        <p>I run eusend – it’s an email API that runs on its own servers in the EU.</p>
        <p>
          I also do some side projects for fun. FlyttBilen (basically Norwegian for “move your car”),
          for example, is a 100% free notification service that pings car owners to move their car
          before roadwork in Oslo.
        </p>
        <p>
          The rest of the time I’m an audio engineer at P4, Norway’s biggest commercial radio
          station.
        </p>
      </section>

      <section>
        <h2>Projects</h2>
        <ul className="list projects">
          <li>
            <a href="https://eusend.dev">
              <span>eusend</span>
              <span className="muted">
                {release ? `Latest: ${release}` : 'Email API for developers, hosted in the EU'}
              </span>
            </a>
          </li>
          <li>
            <a href="https://www.flyttbilen.no">
              <span>FlyttBilen</span>
              <span className="muted">
                {roadworks
                  ? `${roadworks} roadworks in Oslo right now`
                  : 'Roadwork and street cleaning alerts for Oslo'}
              </span>
            </a>
          </li>
        </ul>
      </section>

      <section>
        <h2>Writing</h2>
        <ul className="list writing">
          {posts.map((post) => (
            <li key={post.href}>
              <a href={post.href}>
                <span>{post.title}</span>
                <time className="muted" dateTime={post.date}>
                  {post.label}
                </time>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer>
        <CopyEmail address="sivert@eusend.dev" />
        <a className="link" href="https://github.com/sivertbjo">
          GitHub
        </a>
      </footer>
    </main>
  )
}
