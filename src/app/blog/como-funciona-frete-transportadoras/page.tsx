import type { Metadata } from 'next'
import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Como Funciona o Calculo de Frete nas Transportadoras | MapaFacil',
  description: 'Peso real vs cubado, tabela de precos, GRIS, ad valorem e dicas para economizar no frete.',
}

export default function ArtigoFrete() {
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Article', headline: 'Como Funciona o Calculo de Frete nas Transportadoras', datePublished: '2024-11-15', author: { '@type': 'Organization', name: 'MapaFacil' } }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 py-8">
        <nav className="text-sm text-gray-400 mb-4"><Link href="/" className="hover:text-primary-600">Inicio</Link> {' > '} <Link href="/blog" className="hover:text-primary-600">Blog</Link> {' > '} <span className="text-gray-600">Calculo de Frete</span></nav>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Como Funciona o Calculo de Frete nas Transportadoras</h1>
        <time className="text-sm text-gray-400">15 de novembro de 2024</time>
        <div className="mt-6 prose prose-gray max-w-none">
          <p>O calculo de frete no Brasil envolve mais variaveis do que simplesmente peso e distancia. Transportadoras, Correios e operadores logisticos usam formulas complexas que incluem peso cubado, taxas de seguro, pedagio e ate o valor da mercadoria. Entender como isso funciona pode ajudar voce a economizar.</p>
          <h2>Peso real vs peso cubado</h2>
          <p>O peso real e quanto a carga pesa na balanca. O peso cubado (ou volumetrico) e um calculo que considera o espaco que a carga ocupa no veiculo. A formula e: Peso cubado = (Comprimento x Largura x Altura) / Fator de cubagem. O fator padrao e 6.000 para transporte aereo e 3.000 a 5.000 para rodoviario. A transportadora cobra pelo MAIOR valor entre peso real e cubado.</p>
          <h2>Componentes do frete</h2>
          <p>O frete rodoviario brasileiro tem varios componentes: frete-peso (valor base por kg ou volume), ad valorem (percentual sobre o valor da mercadoria, geralmente 0,3% a 0,5%), GRIS (gerenciamento de risco, seguro contra roubo, 0,1% a 0,3%), pedagio (repassado ao embarcador), taxa de coleta e entrega (TDE), e taxa de dificuldade de entrega em areas rurais.</p>
          <MultiAd position="in-article" className="my-6" />
          <h2>PAC vs SEDEX vs transportadora</h2>
          <p>Para encomendas ate 30kg, o PAC dos Correios e geralmente a opcao mais barata, com prazo de 5 a 15 dias uteis. O SEDEX e 50% a 100% mais caro, mas entrega em 1 a 3 dias. Para cargas acima de 30kg ou em grande volume, transportadoras sao mais economicas. Use nossa <Link href="/frete" className="text-primary-600 hover:underline">calculadora de frete</Link> para comparar.</p>
          <h2>Dicas para economizar</h2>
          <p>Reduza o tamanho da embalagem ao minimo necessario (isso diminui o peso cubado). Negocie tabela de precos se voce envia com frequencia. Compare pelo menos 3 cotacoes antes de enviar. Considere pontos de coleta (como lockers) ao inves de entrega em domicilio. Para e-commerce, o frete gratis acima de um valor minimo pode aumentar o ticket medio e compensar o custo.</p>
          <h2>Rastreamento</h2>
          <p>Todas as principais transportadoras e os Correios oferecem rastreamento por codigo. O codigo de rastreio e gerado na postagem e permite acompanhar cada etapa: coleta, triagem, transporte, chegada na unidade de destino e entrega. Sempre forneca o codigo de rastreio ao destinatario para evitar problemas.</p>
        </div>
        <MultiAd position="bottom" className="mt-8" />
      </article>
    </>
  )
}
