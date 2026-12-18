import { absolute, seo, organization, siteName } from '../lib/site'
import { Schema } from './structured'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Disc3 } from 'lucide-react'
import { stories } from '../lib/archive'
import { News, Subscribe } from './sections'
import ScrollStage, { Vinyl } from './scroll-stage'

export const metadata = {
  ...seo(
    '/',
    'Memória Musical — A história viva do rock',
    'Explore a história do rock nacional e internacional em uma linha do tempo, ouça a Rock FM Brasil e conheça os bastidores dos discos.',
  ),
  title: { absolute: 'Memória Musical — A história viva do rock' },
}
export default function Home() {
  return (
    <ScrollStage>
      <Schema
        data={{
          '@type': 'WebSite',
          url: absolute('/'),
          name: siteName,
          inLanguage: 'pt-BR',
          publisher: organization,
        }}
      />
      <section className="hero">
        <img
          className="cover"
          src="/images/capa.webp"
          fetchPriority="high"
          alt="Fã de rock com camiseta do Memória Musical no palco"
        />
        <div className="wrap">
          <div className="tag">
            Portal de rock <i /> Edição #42
          </div>
          <h1>
            A história viva
            <br />
            do rock
          </h1>
          <div className="brush">Notícias &amp; Bastidores</div>
          <p>
            Reportagens de palco, curiosidades raras de estúdio e os discos que
            moldaram gerações do rock nacional e internacional.
          </p>
          <div className="ctas">
            <a className="button" href="#noticias">
              Ler últimas notícias <ArrowRight size={19} />
            </a>
            <a className="button secondary" href="#curiosidades">
              <Disc3 size={19} /> Explorar curiosidades
            </a>
          </div>
        </div>
      </section>
      <News stories={stories.filter((s) => !s.track)} />
      <section className="rarities" id="curiosidades">
        <div className="wrap">
          <div className="rarityHead">
            <div>
              <div className="tag">Curiosidades</div>
              <h2>Discos que mudaram a história</h2>
              <div className="brush">Lado B &amp; raridades</div>
              <p>
                Uma foto tremida, uma escada de pedra e um coro em Wembley.
                Conheça as histórias por trás do som e das capas do rock.
              </p>
            </div>
            <img
              src="/images/retrato.webp"
              width="1122"
              height="1402"
              alt="Retrato nos bastidores do Memória Musical"
              loading="lazy"
            />
          </div>
          <div className="tracks">
            {stories
              .filter((s) => s.track)
              .map((s, i) => (
                <Link href={'/artigos/' + s.slug} key={s.slug}>
                  <span>
                    {String(i + 1).padStart(2, '0')} / {s.track}
                    <ArrowUpRight size={19} />
                  </span>
                  <h3>{s.title}</h3>
                </Link>
              ))}
          </div>
        </div>
      </section>
      <section className="about wrap" id="sobre">
        <Vinyl />
        <div id="newsletter">
          <div className="tag">Sobre o Memória Musical</div>
          <h2>Acompanhe o portal</h2>
          <p>
            O Memória Musical é um portal independente sobre a história do rock.
            Reunimos notícias, histórias de estúdio e guias de escuta para quem
            gosta de ir além do refrão.
          </p>
          <Subscribe />
        </div>
      </section>
    </ScrollStage>
  )
}
