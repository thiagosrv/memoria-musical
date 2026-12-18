'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useRef, useState, useEffect } from 'react'
import { BandMenu, matchesName } from './band-search'
import { ChevronDown, Search, X, Menu, ArrowUpRight, Rss } from 'lucide-react'
import type { Story } from '../lib/archive'

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
export default function Header({
  stories,
  bands,
}: {
  stories: Story[]
  bands: { name: string; slug: string }[]
}) {
  const pathname = usePathname()
  const SectionLink = pathname === '/' ? 'a' : Link
  const [menu, setMenu] = useState(false)
  const [query, setQuery] = useState('')
  const search = useRef<HTMLDialogElement>(null)
  const nav = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [bandsOpen, setBandsOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const bandResults = query.trim()
    ? bands.filter((b) => matchesName(b.name, query))
    : []
  function closeMenus() {
    setBandsOpen(false)
    setMenu(false)
  }
  function dismissBands() {
    setBandsOpen(false)
    const button = toggle.current?.offsetWidth
      ? toggle.current
      : menuButton.current
    button?.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (bandsOpen && !window.matchMedia('(pointer: coarse)').matches)
      document
        .querySelector<HTMLInputElement>('#bandMenu input')
        ?.focus({ preventScroll: true })
  }, [bandsOpen])
  const filtered = stories.filter((s) =>
    normalize(
      [s.title, s.summary, s.category, s.event, s.year, ...s.topics].join(' '),
    ).includes(normalize(query.trim())),
  )
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!nav.current?.contains(e.target as Node)) closeMenus()
      else if (!(e.target as Element).closest('#bandMenu, .bandsToggle'))
        setBandsOpen(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape' && bandsOpen) dismissBands()
      if (e.key === 'Escape' && menu) {
        setMenu(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [menu, bandsOpen])
  return (
    <header className="header" ref={nav}>
      <div className="wrap bar">
        <Link href="/" onClick={closeMenus} className="brand">
          <img src="/images/marca.webp" alt="Memória Musical" />
        </Link>
        <nav
          aria-label="Principal"
          id="nav"
          className={menu ? 'open' : ''}
          onClick={(e) => {
            if ((e.target as Element).closest('a')) closeMenus()
          }}
        >
          <SectionLink href="/#noticias">Notícias</SectionLink>
          <SectionLink href="/#curiosidades">Curiosidades</SectionLink>
          <SectionLink href="/#discografia">Discografia</SectionLink>
          <Link href="/acervo">Acervo</Link>
          <button
            ref={toggle}
            className="bandsToggle"
            aria-expanded={bandsOpen}
            aria-controls={bandsOpen ? 'bandMenu' : undefined}
            data-current={pathname.startsWith('/bandas')}
            onClick={() => {
              setMenu(false)
              setBandsOpen(!bandsOpen)
            }}
          >
            Bandas <ChevronDown size={15} />
          </button>
        </nav>
        {bandsOpen && <BandMenu bands={bands} close={dismissBands} />}
        <iframe
          className="station"
          title="Rock FM Brasil ao vivo"
          src="/radio.html"
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="no-referrer"
        />
        <div className="actions">
          <button
            className="icon"
            aria-label="Buscar matérias"
            onClick={() => {
              closeMenus()
              setQuery('')
              search.current?.showModal()
            }}
          >
            <Search size={22} />
          </button>
          <Link
            className="button subscribe"
            href="/#newsletter"
            onClick={closeMenus}
          >
            <Rss size={16} />
            Assinar
          </Link>
          <button
            ref={menuButton}
            className="icon hamburger"
            aria-label="Menu"
            aria-expanded={menu}
            aria-controls="nav"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <dialog
        aria-label="Buscar matérias"
        ref={search}
        onClick={(e) => {
          if (e.target === e.currentTarget) search.current?.close()
        }}
      >
        <div className="searchBox">
          <div>
            <Search />
            <input
              type="search"
              aria-label="Buscar no acervo"
              placeholder="Buscar no acervo"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              className="icon"
              aria-label="Fechar busca"
              onClick={() => search.current?.close()}
            >
              <X />
            </button>
          </div>
          {bandResults.length > 0 && (
            <>
              <p className="tag">Bandas</p>
              {bandResults.slice(0, 6).map((b) => (
                <Link
                  key={b.slug}
                  href={'/bandas/' + b.slug}
                  onClick={() => search.current?.close()}
                >
                  {b.name}
                  <ArrowUpRight size={18} />
                </Link>
              ))}
              {bandResults.length > 6 && (
                <Link href="/bandas" onClick={() => search.current?.close()}>
                  Explorar todas as bandas <ArrowUpRight size={18} />
                </Link>
              )}
            </>
          )}
          <p className="tag" aria-live="polite">
            {filtered.length === 0
              ? 'Nenhuma matéria encontrada'
              : filtered.length === 1
                ? '1 matéria'
                : filtered.length + ' matérias'}
          </p>
          {filtered.map((s) => (
            <Link
              href={'/artigos/' + s.slug}
              key={s.slug}
              onClick={() => search.current?.close()}
            >
              {s.title}
              <ArrowUpRight size={18} />
            </Link>
          ))}
          {!filtered.length && !bandResults.length && (
            <p>Tente outro nome de banda, álbum ou assunto.</p>
          )}
        </div>
      </dialog>
    </header>
  )
}
