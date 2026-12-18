'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react'

type Entry = { name: string; slug: string }
export type BandSummary = Entry & {
  genre: string
  origin: string
  year: number
  members: string[]
}
const alphabet = ['0–9', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']
const clean = (value: string) =>
  value
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
const initial = (s: string) =>
  clean(s).charAt(0).toUpperCase().replace(/[0-9]/, '0–9')
export const matchesName = (name: string, query: string) =>
  !!clean(query) && clean(name).includes(clean(query))

function useBandFilter(includeMembers = false) {
  const label = includeMembers
    ? 'Buscar banda ou integrante'
    : 'Buscar banda pelo nome'
  const [query, setQuery] = useState('')
  const [letter, setLetter] = useState('')
  function clear() {
    setQuery('')
    setLetter('')
  }
  function matches(band: Entry & { members?: string[] }) {
    return (
      (!letter || initial(band.name) === letter) &&
      (!query.trim() ||
        matchesName(band.name, query) ||
        band.members?.some((person) => matchesName(person, query)))
    )
  }
  const controls = (
    <>
      <label className="bandSearch">
        <Search size={19} />
        <input
          type="search"
          placeholder={label}
          aria-label={label}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setLetter('')
          }}
        />
      </label>
      <div
        className="bandLetters"
        role="group"
        aria-label="Filtrar por inicial"
      >
        {alphabet.map((l) => (
          <button
            key={l}
            aria-pressed={letter === l}
            onClick={() => {
              setQuery('')
              setLetter(letter === l ? '' : l)
            }}
          >
            {l}
          </button>
        ))}
      </div>
    </>
  )
  return { matches, controls, clear, active: !!(query.trim() || letter) }
}

export function BandMenu({
  bands,
  close,
}: {
  bands: Entry[]
  close: () => void
}) {
  const { matches, controls, active, clear } = useBandFilter()
  const results = active
    ? bands.filter(matches)
    : ['queen', 'legiao-urbana', 'pink-floyd', 'metallica']
        .map((slug) => bands.find((b) => b.slug === slug))
        .filter((b) => !!b)
  return (
    <section
      className="bandMenu"
      id="bandMenu"
      aria-label="Procurar bandas"
      onKeyDown={(e) => {
        if (e.key === 'Escape') e.preventDefault()
      }}
    >
      <div className="bandLine">
        <strong>Bandas de A a Z</strong>
        <button onClick={close} className="icon" aria-label="Fechar bandas">
          <X size={20} />
        </button>
      </div>
      {controls}
      <Link href="/bandas" className="bandAll" onClick={close}>
        Ver todas as {bands.length} bandas <ArrowRight size={18} />
      </Link>
      <p className="tag" aria-live="polite">
        {active ? count(results.length) : 'Sugestões'}
      </p>
      <div className="bandHits">
        {results.map((b) => (
          <Link
            href={'/bandas/' + b.slug}
            key={b.slug}
            prefetch={false}
            onClick={close}
          >
            {b.name}
            <ArrowUpRight size={16} />
          </Link>
        ))}
        {!results.length && <button onClick={clear}>Limpar busca</button>}
      </div>
    </section>
  )
}

function count(n: number) {
  return n === 0
    ? 'Nenhuma banda encontrada'
    : n === 1
      ? '1 banda'
      : n + ' bandas'
}

export function Directory({ bands }: { bands: BandSummary[] }) {
  const { matches, controls, active, clear } = useBandFilter(true)
  const [local, setLocal] = useState(false)
  const results = bands.filter(
    (b) => matches(b) && (!local || b.origin.endsWith(', Brasil')),
  )
  return (
    <div className="wrap directory">
      <div className="bandControls">
        {controls}
        <div className="bandLine">
          <div className="bandScope" role="group" aria-label="Origem">
            <button aria-pressed={!local} onClick={() => setLocal(false)}>
              Todas
            </button>
            <button aria-pressed={local} onClick={() => setLocal(true)}>
              Brasileiras
            </button>
          </div>
          <div className="bandCount" aria-live="polite">
            {count(results.length)}
            {(active || local) && (
              <button
                onClick={() => {
                  clear()
                  setLocal(false)
                }}
              >
                Limpar <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
      {!results.length && (
        <p className="emptyBand">Tente outro nome ou escolha outra inicial.</p>
      )}
      {alphabet.map((l) => {
        const group = results.filter((b) => initial(b.name) === l)
        return group.length ? (
          <section className="bandGroup" key={l}>
            <h2>{l}</h2>
            <div className="bandGrid">
              {group.map((b) => (
                <Link href={'/bandas/' + b.slug} key={b.slug} prefetch={false}>
                  <span>
                    <b>{b.name}</b>
                    <small>
                      {b.genre} · {b.year}
                    </small>
                  </span>
                  <ArrowUpRight size={19} />
                </Link>
              ))}
            </div>
          </section>
        ) : null
      })}
    </div>
  )
}
