import type { MetadataRoute } from 'next'
import { absolute, indexable } from '../lib/site'
export default function robots(): MetadataRoute.Robots {
  return {
    rules: indexable
      ? { userAgent: '*', allow: '/', disallow: '/radio.html' }
      : { userAgent: '*', disallow: '/' },
    sitemap: absolute('/sitemap.xml'),
  }
}
