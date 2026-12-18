import { bandNames } from '../../../lib/bands'
import Link from 'next/link'
import ScrollStage from '../../scroll-stage'
import { Schema } from '../../structured'
import { absolute, organization, seo } from '../../../lib/site'
import { stories, findEntry, related, references } from '../../../lib/archive'
import { notFound } from 'next/navigation'
import Markdown from 'react-markdown'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return stories.map((s) => ({ slug: s.slug }))
}
export async function generateMetadata({ params }: Props) {
  const data = findEntry((await params).slug)
  if (!data) notFound()
  const { story } = data
  return seo(
    '/artigos/' + story.slug,
    story.title,
    story.summary,
    story.image,
    story.date,
  )
}
export default async function Article({ params }: Props) {
  const data = findEntry((await params).slug)
  if (!data) notFound()
  const { story, body } = data
  const path = '/artigos/' + story.slug
  const sources = references(story)
  const date = new Date(story.date).toLocaleDateString('pt-BR', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  return (
    <ScrollStage className="reading wrap">
      <Schema
        trail={[
          ['Acervo', '/acervo'],
          [story.title, path],
        ]}
        data={{
          '@type': 'Article',
          mainEntityOfPage: absolute(path),
          headline: story.title,
          description: story.summary,
          inLanguage: 'pt-BR',
          articleSection: story.category,
          datePublished: story.date + 'T00:00:00Z',
          image: absolute('/images/' + story.image + '.webp'),
          author: organization,
          publisher: organization,
          keywords: story.topics,
          citation: sources.map((f) => f.url),
        }}
      />
      <Link
        className="back"
        href={
          story.track
            ? '/#curiosidades'
            : story.category === 'Discografia'
              ? '/#discografia'
              : '/#noticias'
        }
      >
        <ArrowLeft size={17} />
        Voltar ao portal
      </Link>
      <article>
        <div className="tag">
          {story.category} <i />
          {story.minutes} min de leitura
        </div>
        <h1>{story.title}</h1>
        <p className="lead">{story.summary}</p>
        <div className="byline">
          <Link href="/editorial">Redação Memória Musical</Link> ·{' '}
          <time dateTime={story.date}>{date}</time>
        </div>
        <img src={'/images/' + story.image + '.webp'} alt="" />
        <div className="body">
          <Markdown
            skipHtml
            components={{
              a: ({ href, children }) =>
                href?.startsWith('/') && !href.startsWith('//') ? (
                  <Link href={href}>{children}</Link>
                ) : (
                  <a href={href} target="_blank" rel="noreferrer">
                    {children}
                  </a>
                ),
            }}
          >
            {body}
          </Markdown>
        </div>
        <aside className="sources">
          <h2>Referências</h2>
          {sources.map((f) => (
            <a key={f.id} href={f.url} target="_blank" rel="noreferrer">
              {f.nome} <ArrowUpRight size={16} />
            </a>
          ))}
          {bandNames
            .filter((b) => story.topics.includes(b.name))
            .map((b) => (
              <Link key={b.slug} href={'/bandas/' + b.slug}>
                História e discografia de {b.name} <ArrowRight size={16} />
              </Link>
            ))}
          <Link href={'/acervo#' + story.slug}>
            {story.year} na linha do tempo <ArrowRight size={16} />
          </Link>
        </aside>
      </article>
      <section className="recommendations">
        <h2 className="tag">Leia também</h2>
        {related(story).map((item) => (
          <Link className="next" key={item.slug} href={'/artigos/' + item.slug}>
            <span>
              {item.year} · {item.topics[0]} <ArrowRight size={18} />
            </span>
            <h3>{item.title}</h3>
          </Link>
        ))}
      </section>
    </ScrollStage>
  )
}
