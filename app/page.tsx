import { getLatestRelease, getRoadworks } from "../lib/live";
import { Bio } from "./bio";
import { CopyEmail } from "./copy-email";

const posts = [
  {
    title: "How audio forced me into IT",
    href: "/writing/radio",
    date: "2026-12",
    label: "Dec 2026",
  },
];

export default async function Home() {
  const [release, roadworks] = await Promise.all([
    getLatestRelease(),
    getRoadworks(),
  ]);

  return (
    <main>
      <Bio />

      <section>
        <h2>Projects</h2>
        <ul className="list projects">
          <li>
            <a href="https://eusend.dev">
              <span>eusend</span>
              <span className="muted">
                {release
                  ? `Latest: ${release}`
                  : "Email API for developers, hosted in the EU"}
              </span>
            </a>
          </li>
          <li>
            <a href="https://www.flyttbilen.no">
              <span>FlyttBilen</span>
              <span className="muted">
                {roadworks
                  ? `${roadworks} roadworks in Oslo right now`
                  : "Roadwork and street cleaning alerts for Oslo"}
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
  );
}
