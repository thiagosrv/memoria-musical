import { absolute, siteName } from '../lib/site'
type Data = Record<string, unknown>
export function Schema({
  data,
  trail = [],
}: {
  data: Data
  trail?: [string, string][]
}) {
  const graph = [data]
  if (trail.length)
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [[siteName, '/'], ...trail].map(([name, url], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: absolute(url),
      })),
    })
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': graph,
        }).replace(/</g, '\\u003c'),
      }}
    />
  )
}
