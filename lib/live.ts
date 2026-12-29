// Live project details. Each returns null on any failure, so the page can fall
// back to static text.

async function fetchText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    })
    return res.ok ? await res.text() : null
  } catch {
    return null
  }
}

function decodeEntities(text: string): string {
  return text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&(apos|#39);/g, "'")
    .replace(/&amp;/g, '&')
}

/** Title of the newest entry in the eusend changelog. */
export async function getLatestRelease(): Promise<string | null> {
  const xml = await fetchText('https://eusend.dev/changelog/rss.xml')
  const title = xml?.match(/<item>\s*<title>([^<]+)<\/title>/)?.[1]
  return title ? decodeEntities(title.trim()) : null
}

/** Number of active roadworks, read from the FlyttBilen homepage markup. */
export async function getRoadworks(): Promise<number | null> {
  const html = await fetchText('https://www.flyttbilen.no')
  const count = html?.match(/>(\d+)<\/span>\s*<span[^>]*>gravearbeid</)?.[1]
  return count ? Number(count) : null
}
