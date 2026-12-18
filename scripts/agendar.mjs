import { existsSync, readFileSync, readdirSync, renameSync } from 'node:fs'
import { parse } from 'yaml'

const today = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'America/Sao_Paulo',
}).format(new Date())
const waiting = readdirSync('aprovados', { withFileTypes: true }).filter(
  (item) => item.name.endsWith('.md'),
)
const due = []
for (const item of waiting) {
  if (!item.isFile() || !/^[a-z0-9-]+\.md$/.test(item.name))
    throw Error('Arquivo inválido na fila')
  const from = 'aprovados/' + item.name
  const to = 'content/' + item.name
  if (existsSync(to)) throw Error('O artigo já existe em ' + to)
  const metadata = readFileSync(from, 'utf8')
    .replaceAll('\r\n', '\n')
    .match(/^---\n([\s\S]+?)\n---\n/)
  const date = metadata && parse(metadata[1]).date
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    isNaN(Date.parse(date)) ||
    new Date(date).toISOString().slice(0, 10) !== date
  )
    throw Error('Data inválida em ' + from)
  if (date <= today) due.push({ from, to })
}
for (const { from, to } of due) renameSync(from, to)
console.log(today, '· Matérias transferidas para publicação:', due.length)
