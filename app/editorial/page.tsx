import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import ScrollStage from '../scroll-stage'
import { absolute, seo, organization } from '../../lib/site'
import { Schema } from '../structured'
const title = 'Como fazemos o Memória Musical'
export const metadata = seo(
  '/editorial',
  title,
  'Conheça o projeto editorial, as fontes, os critérios de seleção do acervo e a rádio que toca no Memória Musical.',
  'estudio',
)
export default function Editorial() {
  return (
    <ScrollStage className="reading wrap">
      <Schema
        trail={[[title, '/editorial']]}
        data={{
          '@type': 'AboutPage',
          name: title,
          url: absolute('/editorial'),
          about: organization,
        }}
      />
      <Link className="back" href="/">
        <ArrowLeft size={16} /> Início
      </Link>
      <div className="tag">Editorial</div>
      <h1>{title}</h1>
      <div className="body">
        <p>
          O Memória Musical é um portal independente em português dedicado à
          história do rock. Partimos de uma pergunta que dá para ouvir na
          gravação. De onde vem o eco na bateria de John Bonham? Por que o fim
          de um disco dos Beatles muda de um toca-discos para outro?
        </p>
        <h2>Como organizamos o acervo</h2>
        <p>
          A <Link href="/acervo">linha do tempo</Link> situa cada história no
          ano do acontecimento, do lançamento ou da invenção. A data no início
          da matéria mostra quando o texto foi publicado. Guias de escuta e
          análises trazem interpretações da redação.
        </p>
        <h2>Fontes e referências</h2>
        <p>
          Priorizamos discografias oficiais, registros de shows, museus e
          arquivos culturais. As referências ao fim das matérias permitem
          consultar o contexto histórico e explorar as obras citadas. As imagens
          de ambientação são ilustrativas.
        </p>
        <h2>Como selecionamos as bandas</h2>
        <p>
          O <Link href="/bandas">guia de bandas</Link> reúne artistas
          brasileiros e internacionais de diferentes épocas e vertentes do rock,
          em ordem alfabética. A seleção é editorial e inclui nomes de gêneros
          vizinhos que fizeram parte dessas cenas. Usamos a inicial do nome
          completo, incluindo artigos como The e Os.
        </p>
        <p>
          Cada perfil traz um resumo histórico e uma dica de escuta da redação.
          Os integrantes em destaque podem vir de fases diferentes da banda. O
          ano de formação pode diferir do início de atividades sob um nome
          anterior. As datas e os títulos da discografia têm como referência os
          verbetes dos colaboradores da Wikipédia, indicados em cada perfil. A
          seleção cobre lançamentos até 2025 e pode incluir discos ao vivo, EPs,
          coletâneas e edições regionais. As capas do guia são ilustrações do
          Memória Musical.
        </p>
        <h2>A rádio do cabeçalho</h2>
        <p>
          A programação ao vivo é da{' '}
          <a
            href="https://www.rockfmbrasil.com.br/"
            target="_blank"
            rel="noreferrer"
          >
            Rock FM Brasil
          </a>
          . Quando você aperta o play, o{' '}
          <a
            href="https://onlineradiobox.com/br/rockfm/"
            target="_blank"
            rel="noreferrer"
          >
            Online Radio Box
          </a>{' '}
          carrega o player e conecta seu navegador à transmissão. A emissora
          escolhe as músicas e fornece os dados das faixas. O controle de pausa
          interrompe a transmissão e o próximo play volta ao vivo.
        </p>
      </div>
      <Link className="allStories" href="/acervo">
        Conheça o acervo <ArrowRight size={16} />
      </Link>
    </ScrollStage>
  )
}
