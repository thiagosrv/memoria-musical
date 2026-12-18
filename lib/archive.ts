import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import { fontes } from '../config/fontes.json'

export type Story = {
  year: number
  event: string
  topics: string[]
  sources: string[]
  title: string
  category: 'Notícias' | 'Curiosidades' | 'Discografia'
  summary: string
  image: string
  date: string
  track?: string
  slug: string
  minutes: number
}

const dir = join(process.cwd(), 'content')
const titles = new Set<string>()
const images = new Set(readdirSync(join(process.cwd(), 'public/images')))
if (
  new Set(fontes.map((f) => f.id)).size !== fontes.length ||
  fontes.some((f) => !f.nome.trim() || new URL(f.url).protocol !== 'https:')
) {
  throw new Error(
    'Cada fonte precisa de um identificador único, nome e link HTTPS.',
  )
}
const entries = readdirSync(dir)
  .filter((file) => file.endsWith('.md'))
  .map((file) => {
    const raw = readFileSync(join(dir, file), 'utf8').replace(/\r\n/g, '\n')
    const [, meta, body] = raw.match(/^---\n([\s\S]+?)\n---\n([\s\S]+)/) ?? []
    if (!meta || !body?.trim())
      throw new Error('Conteúdo incompleto em ' + file)
    const data = parse(meta)
    if (
      typeof data?.date !== 'string' ||
      !Number.isInteger(data.year) ||
      data.year < 1800 ||
      data.year > Number(data.date?.slice(0, 4)) ||
      !Array.isArray(data.sources) ||
      !data.sources.length ||
      !data.sources.every((id: unknown) => fontes.some((f) => f.id === id)) ||
      !Array.isArray(data.topics) ||
      !data.topics.length ||
      !data.topics.every(
        (topic: unknown) => typeof topic === 'string' && topic.trim(),
      ) ||
      !['Notícias', 'Curiosidades', 'Discografia'].includes(data.category) ||
      !['title', 'summary', 'date', 'image', 'event'].every(
        (key) => typeof data[key] === 'string' && data[key].trim(),
      ) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
      isNaN(Date.parse(data.date)) ||
      new Date(data.date).toISOString().slice(0, 10) !== data.date ||
      !/^[a-z0-9-]+\.md$/.test(file) ||
      !/^[a-z0-9-]+$/.test(data.image) ||
      !images.has(data.image + '.webp')
    ) {
      throw new Error('Metadados inválidos em ' + file)
    }
    const title = data.title.toLowerCase().trim().replace(/\s+/g, ' ')
    if (titles.has(title)) throw new Error('Título duplicado em ' + file)
    titles.add(title)
    const story: Story = {
      ...data,
      slug: file.slice(0, -3),
      minutes: Math.ceil(body.trim().split(/\s+/).length / 200),
    }
    return { story, body }
  })
  .sort((a, b) => b.story.date.localeCompare(a.story.date))
export const stories = entries.map((e) => e.story)
export function findEntry(slug: string) {
  return entries.find((e) => e.story.slug === slug)
}

export function references(story: Story) {
  return fontes.filter((f) => story.sources.includes(f.id))
}
export function related(story: Story) {
  const score = (s: Story) =>
    s.topics.filter((t) => story.topics.includes(t)).length * 100 -
    Math.abs(s.year - story.year)
  return stories
    .filter((s) => s.slug !== story.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 2)
}
