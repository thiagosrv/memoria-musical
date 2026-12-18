import type { Metadata } from 'next'

const production = process.env.VERCEL_PROJECT_PRODUCTION_URL
const canonicalHost =
  process.env.SITE_URL || (production && 'https://' + production)
export const origin = new URL(canonicalHost || 'http://localhost:3000').origin
export const indexable =
  Boolean(canonicalHost) &&
  process.env.VERCEL_ENV !== 'preview' &&
  process.env.NO_INDEX !== '1'
export const absolute = (path: string) => new URL(path, origin).href
export const siteName = 'Memória Musical'
export const organization = {
  '@type': 'Organization',
  name: siteName,
  url: absolute('/'),
  logo: absolute('/images/marca.webp'),
}

export function seo(
  path: string,
  title: string,
  description: string,
  image = 'capa',
  published?: string,
): Metadata {
  const url = absolute(path)
  const images = [absolute('/images/' + image + '.webp')]
  return {
    title,
    description,
    alternates: {
      canonical: url,
      types: { 'application/rss+xml': absolute('/feed.xml') },
    },
    openGraph: {
      title,
      description,
      url,
      locale: 'pt_BR',
      siteName,
      images,
      ...(published
        ? { type: 'article', publishedTime: published + 'T00:00:00Z' }
        : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
