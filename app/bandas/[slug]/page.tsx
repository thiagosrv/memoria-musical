import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowRight,
  Headphones,
  Disc3,
} from 'lucide-react'
import { bands, similarBands } from '../../../lib/bands'
import { absolute, seo } from '../../../lib/site'
import { stories } from '../../../lib/archive'
import ScrollStage from '../../scroll-stage'
import { Schema } from '../../structured'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return bands.map(({ slug }) => ({ slug }))
}
async function getBand(params: Props['params']) {
  const { slug } = await params
  const band = bands.find((b) => b.slug === slug)
  if (!band) notFound()
  return band
}
export async function generateMetadata({ params }: Props) {
  const b = await getBand(params)
  return seo(
    '/bandas/' + b.slug,
    b.name + ' — história e discografia',
    'Conheça a trajetória de ' +
      b.name +
      ', de ' +
      b.origin +
      ', desde ' +
      b.year +
      '. Explore a discografia em ordem cronológica e ouça “' +
      b.song +
      '”.',
    'vinil',
  )
}

export default async function Profile({ params }: Props) {
  const band = await getBand(params)
  const {
    name,
    origin,
    genre,
    year,
    history,
    albums,
    song,
    tip,
    slug,
    source,
  } = band
  const path = '/bandas/' + slug
  const articles = stories.filter((s) => s.topics.includes(name))
  // Limita também a altura quando a capa precisa de três ou quatro linhas.
  const maxSize = name.length > 18 ? 10.5 : name.length > 11 ? 13 : 19
  const image = ['palco', 'estudio', 'vinil'][year % 3]
  const longest = Math.max(...name.split(' ').map((s) => s.length))
  return (
    <ScrollStage className="bandPage">
      <Schema
        trail={[
          ['Bandas', '/bandas'],
          [name, path],
        ]}
        data={{
          '@type': 'MusicGroup',
          name,
          url: absolute(path),
          sameAs: [source],
          description: history,
          genre,
          foundingDate: String(year),
          foundingLocation: { '@type': 'Place', name: origin },
          album: albums.map((a) => ({
            '@type': 'MusicAlbum',
            name: a.title,
            datePublished: String(a.year),
            byArtist: { '@type': 'MusicGroup', name },
          })),
        }}
      />
      <article>
        <section className="bandIntro">
          <div className="wrap">
            <div className="bandText">
              <Link className="back" href="/bandas">
                <ArrowLeft size={16} /> Todas as bandas
              </Link>
              <p className="tag">{genre}</p>
              <h1 className={longest > 10 ? 'longName' : ''}>{name}</h1>
              <p className="bandOrigin">
                {origin} <span>•</span> Formação em {year}
              </p>
            </div>
            <div className="sleeve" aria-hidden="true">
              <div className="record" />
              <div
                className="jacket"
                style={{ backgroundImage: 'url(/images/' + image + '.webp)' }}
              >
                <div>
                  <span>Memória Musical</span>
                  <span>STEREO</span>
                </div>
                <strong
                  style={{ fontSize: Math.min(maxSize, 104 / longest) + 'cqw' }}
                >
                  {name}
                </strong>
                <div>
                  <Disc3 size={20} />
                  <span>MM • {year}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <div className="wrap bandContent">
          <div>
            <section className="history">
              <h2>História</h2>
              <p>{history}</p>
              <div className="members">
                <h3>Nomes que marcaram a banda</h3>
                <ul>
                  {band.members.map((person) => (
                    <li key={person}>{person}</li>
                  ))}
                </ul>
              </div>
            </section>
            <aside className="listen">
              <div className="tag">
                <Headphones size={18} /> Por onde começar
              </div>
              <h2>{song}</h2>
              <p>{tip}</p>
              <a
                target="_blank"
                rel="noreferrer"
                href={
                  'https://open.spotify.com/search/' +
                  encodeURIComponent(name + ' ' + song)
                }
              >
                Buscar no Spotify <ArrowUpRight size={17} />
              </a>
            </aside>
            {articles.length > 0 && (
              <section className="bandStories">
                <h2>Na revista</h2>
                {articles.map((s) => (
                  <Link key={s.slug} href={'/artigos/' + s.slug}>
                    {s.title}
                    <ArrowRight size={18} />
                  </Link>
                ))}
              </section>
            )}
          </div>
          <section className="discography">
            <h2>Discografia selecionada</h2>
            <p>Lançamentos até 2025 em ordem cronológica.</p>
            <ol>
              {albums.map((a) => (
                <li key={a.year + a.title + (a.edition || '')}>
                  <time dateTime={String(a.year)}>{a.year}</time>
                  <span>
                    {a.title}
                    {a.edition && <small>{a.edition}</small>}
                  </span>
                </li>
              ))}
            </ol>
            <div className="catalogSource">
              <a href={source} target="_blank" rel="noreferrer">
                Fonte do catálogo · Wikipédia{' '}
                {source.includes('//en.') ? '(EN)' : '(PT)'}{' '}
                <ArrowUpRight size={15} />
              </a>
              <Link href="/editorial">Critérios editoriais</Link>
            </div>
          </section>
        </div>
      </article>
      <section className="wrap explore">
        <div className="tag">Continue explorando</div>
        <div className="bandGrid">
          {similarBands(band).map((b) => (
            <Link key={b.slug} href={'/bandas/' + b.slug}>
              <span>
                <b>{b.name}</b>
                <small>
                  {b.genre} · {b.year}
                </small>
              </span>
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </div>
      </section>
    </ScrollStage>
  )
}
