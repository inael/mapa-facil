import type { Metadata } from 'next'
import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Como Buscar CEP: Guia Completo 2024 | MapaFacil',
  description: 'Aprenda todas as formas de encontrar um CEP no Brasil: por endereco, por bairro, pelo site dos Correios e por API.',
}

export default function ArtigoCep() {
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Article', headline: 'Como Buscar CEP: Guia Completo 2024', datePublished: '2024-12-01', author: { '@type': 'Organization', name: 'MapaFacil' } }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 py-8">
        <nav className="text-sm text-gray-400 mb-4"><Link href="/" className="hover:text-primary-600">Inicio</Link> {' > '} <Link href="/blog" className="hover:text-primary-600">Blog</Link> {' > '} <span className="text-gray-600">Como Buscar CEP</span></nav>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Como Buscar CEP: Guia Completo 2024</h1>
        <time className="text-sm text-gray-400">01 de dezembro de 2024</time>
        <div className="mt-6 prose prose-gray max-w-none">
          <p>O CEP (Codigo de Enderecamento Postal) e essencial para enviar encomendas, preencher cadastros e contratar servicos no Brasil. Existem varias formas de encontrar um CEP, desde ferramentas online ate o site oficial dos Correios. Neste guia completo, vamos mostrar todas as opcoes disponiveis.</p>
          <h2>1. Busca por CEP (voce tem o numero)</h2>
          <p>Se voce ja tem o CEP e quer saber qual endereco corresponde, basta digita-lo em nossa <Link href="/cep" className="text-primary-600 hover:underline">ferramenta de busca de CEP</Link>. A consulta e instantanea e retorna logradouro, bairro, cidade e estado. Funciona com ou sem o hifen (01001-000 ou 01001000).</p>
          <h2>2. Busca por endereco (voce tem a rua)</h2>
          <p>Quando voce sabe o endereco mas nao o CEP, use a <Link href="/endereco" className="text-primary-600 hover:underline">busca por endereco</Link>. Informe o estado, a cidade e pelo menos 3 letras do nome da rua. O sistema retorna todos os CEPs correspondentes. Ruas longas podem ter varios CEPs por trecho.</p>
          <MultiAd position="in-article" className="my-6" />
          <h2>3. Site dos Correios</h2>
          <p>O site oficial dos Correios (buscacepinter.correios.com.br) permite buscar CEP por endereco e endereco por CEP. E a fonte oficial, mas pode ser lento em horarios de pico. Nossa ferramenta usa a mesma base de dados atraves da API ViaCEP.</p>
          <h2>4. API ViaCEP para desenvolvedores</h2>
          <p>Desenvolvedores podem integrar a busca de CEP em seus sistemas usando a API gratuita do ViaCEP. O endpoint e simples: viacep.com.br/ws/CEEP/json/ retorna um JSON com todos os dados. A API aceita ate 300 requisicoes por minuto sem autenticacao.</p>
          <h2>5. Estrutura do CEP brasileiro</h2>
          <p>O CEP tem 8 digitos divididos em duas partes: os 5 primeiros indicam a regiao, sub-regiao, setor, subsetor e divisor de subsetor. Os 3 ultimos identificam o logradouro ou faixa de logradouros. O primeiro digito indica a macrorregiao: 0 e 1 para Sao Paulo, 2 para Rio de Janeiro e Espirito Santo, 3 para Minas Gerais, e assim por diante ate 9 para Mato Grosso do Sul e Mato Grosso.</p>
          <h2>6. CEPs especiais</h2>
          <p>Algumas entidades tem CEPs proprios chamados CEPs especiais ou CEPs de grande usuario. Empresas que recebem mais de 500 correspondencias por dia, orgaos publicos e caixas postais tem CEPs unicos que nao aparecem na busca convencional por endereco. E o caso de grandes bancos, tribunais e universidades.</p>
        </div>
        <MultiAd position="bottom" className="mt-8" />
      
        {/* Ferramentas relacionadas */}
        <div className="mt-8 p-6 bg-primary-50 rounded-xl border border-primary-200">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Explore outras ferramentas gratuitas</h3>
          <div className="flex flex-wrap gap-2">
            <a href="https://valida-facil.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              ValidaFacil <span className="text-gray-400">- Validador de CEP e documentos</span>
            </a>
            <a href="https://calcula-facil-ckd.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              CalculaFacil <span className="text-gray-400">- Calculadoras financeiras</span>
            </a>
            <a href="https://converte-facil-cso.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              ConverteFacil <span className="text-gray-400">- Conversor de unidades</span>
            </a>
          </div>
        </div>
      </article>
    </>
  )
}
