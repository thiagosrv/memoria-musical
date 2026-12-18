import catalog from '../data/bands.json'

export const bands = [...catalog].sort((a, b) =>
  a.name.localeCompare(b.name, 'pt-BR'),
)
export const bandNames = bands.map(({ name, slug }) => ({ name, slug }))
export type Band = (typeof bands)[number]

export function similarBands(band: Band) {
  const score = (other: Band) =>
    (other.genre === band.genre ? 50 : 0) +
    (other.origin === band.origin ? 14 : 0) +
    (other.origin.split(', ').at(-1) === band.origin.split(', ').at(-1)
      ? 6
      : 0) -
    Math.abs(other.year - band.year)
  return bands
    .filter((b) => b !== band)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 4)
}
