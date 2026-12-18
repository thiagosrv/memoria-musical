import { bands } from '../../lib/bands'
import { seo, absolute } from '../../lib/site'
import { Schema } from '../structured'
import ScrollStage from '../scroll-stage'
import { Directory } from '../band-search'

const title = 'Bandas de rock de A a Z'
const description =
  'Encontre ' +
  bands.length +
  ' bandas de rock nacional e internacional por nome ou inicial. Conheça a história de cada uma, explore os discos e escolha uma faixa para começar.'
export const metadata = seo('/bandas', title, description, 'palco')
export default function BandsPage() {
  const list = bands.map(({ name, slug, genre, year, origin, members }) => ({
    name,
    slug,
    genre,
    year,
    origin,
    members,
  }))
  return (
    <ScrollStage className="bandsPage">
      <Schema
        trail={[[title, '/bandas']]}
        data={{
          '@type': 'CollectionPage',
          name: title,
          url: absolute('/bandas'),
          description,
          inLanguage: 'pt-BR',
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: list.length,
            itemListElement: list.map((b, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: b.name,
              url: absolute('/bandas/' + b.slug),
            })),
          },
        }}
      />
      <section className="directoryIntro">
        <div className="wrap">
          <p className="tag">Guia de escuta</p>
          <h1>
            Bandas de rock <span>de A a Z</span>
          </h1>
          <p>História, discografia e uma faixa para começar.</p>
        </div>
      </section>
      <Directory bands={list} />
    </ScrollStage>
  )
}
