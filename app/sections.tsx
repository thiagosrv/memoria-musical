'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, Check, Copy, Rss } from 'lucide-react'
import { useCardEntrances } from './scroll-stage'
import type { Story } from '../lib/archive'

const categories = ['Todas', 'Notícias', 'Curiosidades', 'Discografia']
export function News({ stories }: { stories: Story[] }) {
  const [active, setActive] = useState(0)
  const [count, setCount] = useState(6)
  const grid = useCardEntrances(active, count)
  const filtered = stories.filter(
    (s) => active === 0 || s.category === categories[active],
  )
  useEffect(() => {
    function sync() {
      if (location.hash === '#discografia') setActive(3)
      if (location.hash === '#noticias') setActive(0)
      setCount(6)
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  return (
    <section className="news" id="noticias">
      <div className="wrap" id="discografia">
        <div className="newsHead">
          <div>
            <div className="tag">Notícias &amp; blog</div>
            <h2>Últimas do rock</h2>
          </div>
          <div className="filters" role="group" aria-label="Filtrar matérias">
            {categories.map((category, i) => (
              <button
                aria-pressed={i === active}
                key={category}
                onClick={() => {
                  setActive(i)
                  setCount(6)
                  history.replaceState(
                    null,
                    '',
                    i === 3
                      ? '#discografia'
                      : i === 0
                        ? '#noticias'
                        : location.pathname,
                  )
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <div ref={grid} className="grid" aria-live="polite">
          {filtered.slice(0, count).map((s) => (
            <article key={s.slug}>
              <Link className="card" href={'/artigos/' + s.slug}>
                <div className="frame">
                  <img src={'/images/' + s.image + '.webp'} alt="" />
                </div>
                <div className="info">
                  <span className="meta">
                    {s.category} <i />{' '}
                    <time dateTime={s.date}>
                      {new Date(s.date)
                        .toLocaleDateString('pt-BR', {
                          timeZone: 'UTC',
                          month: 'short',
                          day: '2-digit',
                          year: 'numeric',
                        })
                        .replaceAll(' de ', ' ')
                        .replace('.', '')}
                    </time>
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.summary}</p>
                  <div className="read">
                    <span>{s.minutes} min de leitura</span> Ler matéria{' '}
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
        {filtered.length > count && (
          <button className="button more" onClick={() => setCount(count + 6)}>
            Carregar mais
          </button>
        )}
        <Link className="allStories" href="/acervo">
          Explorar o acervo <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  )
}

export function Subscribe() {
  const [copied, setCopied] = useState(false)
  const [fallback, setFallback] = useState('')
  async function copy() {
    const url = new URL('/feed.xml', window.location.href).href
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 3500)
    } catch {
      setFallback(url)
    }
  }
  return (
    <>
      <p>
        Receba as novas matérias no seu leitor de notícias. Copie o link do RSS
        e cole no Feedly, no Inoreader ou em outro leitor de sua preferência.
      </p>
      <div className="ctas">
        <button onClick={copy} className="button" aria-live="polite">
          {copied ? <Check size={18} /> : <Copy size={18} />}
          {copied ? 'Link copiado' : 'Copiar link do RSS'}
        </button>
        <a className="button secondary" href="/feed.xml">
          <Rss size={18} /> Abrir feed
        </a>
      </div>
      {fallback && (
        <input
          readOnly
          aria-label="Endereço do RSS"
          value={fallback}
          onFocus={(e) => e.target.select()}
        />
      )}
    </>
  )
}
