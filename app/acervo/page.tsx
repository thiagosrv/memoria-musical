import Link from 'next/link'
import { ArrowUpRight, ArrowLeft } from 'lucide-react'
import ScrollStage from '../scroll-stage'
import { stories } from '../../lib/archive'
import { absolute, seo } from '../../lib/site'
import { Schema } from '../structured'

const title = 'Linha do tempo do rock'
const description =
  'Do nascimento do LP aos shows históricos e discos que transformaram o rock. Explore o acervo do Memória Musical por ano e por década.'
export const metadata = seo('/acervo', title, description, 'vinil')
export default function Archive() {
  const entries = [...stories].sort((a, b) => a.year - b.year)
  const decades = Array.from(
    new Set(entries.map((s) => Math.floor(s.year / 10) * 10)),
  )
  return (
    <ScrollStage className="archive wrap">
      <Schema
        trail={[[title, '/acervo']]}
        data={{
          '@type': 'CollectionPage',
          name: title,
          url: absolute('/acervo'),
          description,
          inLanguage: 'pt-BR',
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: entries.map((s, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: absolute('/artigos/' + s.slug),
              name: s.title,
            })),
          },
        }}
      />
      <Link href="/" className="back">
        <ArrowLeft size={16} /> Início
      </Link>
      <div className="tag">Acervo</div>
      <h1>{title}</h1>
      <p className="lead">
        De uma agulha percorrendo os sulcos de um LP ao coro de um estádio
        inteiro. Escolha uma década para conhecer os sons, os lugares e as
        pessoas que marcaram o rock.
      </p>
      <div className="years">
        {decades.map((d) => (
          <a key={d} href={'#anos-' + d}>
            Anos {d}
          </a>
        ))}
      </div>
      {decades.map((d) => (
        <section className="decade" key={d} id={'anos-' + d}>
          <h2>Anos {d}</h2>
          <div>
            {entries
              .filter((s) => s.year >= d && s.year < d + 10)
              .map((s) => (
                <Link
                  className="moment"
                  key={s.slug}
                  id={s.slug}
                  href={'/artigos/' + s.slug}
                >
                  <time>{s.year}</time>
                  <div>
                    <h3>{s.event}</h3>
                    <p>{s.summary}</p>
                  </div>
                  <ArrowUpRight />
                </Link>
              ))}
          </div>
        </section>
      ))}
    </ScrollStage>
  )
}
