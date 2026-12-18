import { bandNames } from '../lib/bands'
import type { MetadataRoute } from 'next'
import { stories } from '../lib/archive'
import { absolute } from '../lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/acervo',
    '/bandas',
    ...bandNames.map((b) => '/bandas/' + b.slug),
    '/editorial',
    ...stories.map((s) => '/artigos/' + s.slug),
  ].map((path) => ({ url: absolute(path) }))
}
