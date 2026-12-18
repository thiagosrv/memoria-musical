import { origin } from '../../lib/site'
import { stories } from '../../lib/archive'
import { type NextRequest } from 'next/server'
const xml = (s: string) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
export function GET(req: NextRequest) {
  const host = req.headers.get('host') || req.nextUrl.host
  const scheme = /^(localhost|127\.0\.0\.1)(:|$)/.test(host) ? 'http' : 'https'
  const site = xml(origin.startsWith('https:') ? origin : scheme + '://' + host)
  const entries = stories.map((story) => {
    const url = site + '/artigos/' + story.slug
    return (
      '<item><title>' +
      xml(story.title) +
      '</title><link>' +
      url +
      '</link><guid>' +
      url +
      '</guid><pubDate>' +
      new Date(story.date).toUTCString() +
      '</pubDate><description>' +
      xml(story.summary) +
      '</description></item>'
    )
  })
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Memória Musical</title><link>' +
      site +
      '</link><description>A história viva do rock</description><language>pt-BR</language>' +
      entries.join('') +
      '</channel></rss>',
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  )
}
