import Link from 'next/link'
import '@fontsource/anton/latin-400.css'
import '@fontsource/permanent-marker/latin-400.css'
import '@fontsource-variable/commissioner'
import './style.css'
import './bands.css'
import { bandNames } from '../lib/bands'
import { origin, indexable } from '../lib/site'
import type { Metadata } from 'next'
import { stories } from '../lib/archive'
import Header from './header'
import { ArrowUp } from 'lucide-react'

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  robots: { index: indexable, follow: indexable },
  title: {
    default: 'Memória Musical — A história viva do rock',
    template: '%s | Memória Musical',
  },
  description:
    'Notícias, discos e bastidores do rock nacional e internacional.',
  alternates: { types: { 'application/rss+xml': '/feed.xml' } },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <body id="topo">
        <a className="skip" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Header stories={stories} bands={bandNames} />
        {children}
        <footer className="bottom">
          <div className="wrap">
            <Link href="/" aria-label="Memória Musical">
              <img src="/images/marca.webp" alt="Memória Musical" width="158" />
            </Link>
            <Link href="/bandas" className="top">
              Bandas
            </Link>
            <Link href="/#sobre" className="top">
              Sobre
            </Link>
            <Link href="/acervo" className="top">
              Acervo
            </Link>
            <Link href="/editorial" className="top">
              Editorial
            </Link>
            <small>
              © {new Date().getFullYear()} Memória Musical · Portal independente
              de rock
            </small>
            <a href="#topo" className="top">
              Voltar ao topo <ArrowUp size={16} />
            </a>
          </div>
        </footer>
      </body>
    </html>
  )
}
