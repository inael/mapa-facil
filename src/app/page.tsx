import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  { href: '/cep', title: 'Buscar CEP', desc: 'Digite o CEP e encontre o endereco completo instantaneamente.', icon: '📍' },
  { href: '/endereco', title: 'Buscar Endereco', desc: 'Encontre CEPs a partir do nome da rua, cidade e estado.', icon: '🏠' },
  { href: '/distancia', title: 'Calcular Distancia', desc: 'Calcule a distancia em km entre dois pontos usando coordenadas.', icon: '📏' },
  { href: '/coordenadas', title: 'Converter Coordenadas', desc: 'Converta entre graus decimais e graus/minutos/segundos (DMS).', icon: '🧭' },
  { href: '/endereco-ficticio', title: 'Endereco Ficticio', desc: 'Gere enderecos brasileiros aleatorios para testes e cadastros.', icon: '🎲' },
  { href: '/frete', title: 'Estimar Frete', desc: 'Calcule o valor estimado do frete por peso e distancia.', icon: '📦' },
]

const badges = [
  { label: '100% Gratuito', icon: '✓' },
  { label: 'Sem Cadastro', icon: '✓' },
  { label: 'No Navegador', icon: '✓' },
  { label: 'Dados dos Correios', icon: '✓' },
]

export default function Home() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'Como buscar CEP gratis?', acceptedAnswer: { '@type': 'Answer', text: 'Use nossa ferramenta Buscar CEP. Basta digitar o CEP de 8 digitos e o endereco completo aparece instantaneamente, sem cadastro.' } },
      { '@type': 'Question', name: 'Como encontrar o CEP de um endereco?', acceptedAnswer: { '@type': 'Answer', text: 'Use a ferramenta Buscar Endereco. Informe o nome da rua, cidade e estado para encontrar todos os CEPs correspondentes.' } },
      { '@type': 'Question', name: 'Como calcular distancia entre duas cidades?', acceptedAnswer: { '@type': 'Answer', text: 'Use a Calculadora de Distancia com as coordenadas de latitude e longitude de cada ponto. A ferramenta calcula a distancia em linha reta usando a formula Haversine.' } },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(14,165,233,0.08),transparent)]" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
          <div className="inline-flex items-center rounded-full bg-sky-50 border border-sky-200 px-4 py-1.5 text-sm font-medium text-sky-700 mb-6">
            Ferramentas de localizacao gratuitas
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
            CEP, Endereco e Distancia
            <br />
            <span className="bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">em Segundos</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-600 leading-relaxed mb-8">
            Busque CEPs, encontre enderecos, calcule distancias e estime fretes. 100% gratis, sem cadastro, direto no navegador.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Link href="/cep" className="inline-flex items-center rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-sky-500/25 hover:shadow-xl hover:shadow-sky-500/30 hover:-translate-y-0.5 transition-all">
              Buscar CEP Agora
            </Link>
            <Link href="/distancia" className="inline-flex items-center rounded-xl bg-white border border-gray-200 px-8 py-3.5 text-base font-semibold text-gray-700 shadow-sm hover:shadow-md hover:border-gray-300 transition-all">
              Calcular Distancia
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {badges.map((b) => (
              <span key={b.label} className="inline-flex items-center gap-1.5 rounded-full bg-gray-50 border border-gray-200 px-3.5 py-1.5 text-sm text-gray-600">
                <span className="text-sky-600 font-bold">{b.icon}</span> {b.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <MultiAd position="top" className="max-w-5xl mx-auto mt-4 px-4" />

      {/* Tools Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Todas as Ferramentas</h2>
          <p className="text-gray-600 max-w-xl mx-auto">Escolha a ferramenta que voce precisa. Todas funcionam instantaneamente no navegador.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:border-sky-200 hover:-translate-y-1 transition-all duration-200">
              <div className="text-3xl mb-4">{t.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-sky-600 mb-2 transition-colors">{t.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{t.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <MultiAd position="middle" className="max-w-5xl mx-auto px-4" />

      {/* How it works */}
      <section className="bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Como Funciona</h2>
            <p className="text-gray-600">Simples, rapido e sem complicacao</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Escolha a ferramenta', desc: 'Selecione entre buscar CEP, endereco, distancia, coordenadas, frete ou endereco ficticio.' },
              { step: '2', title: 'Digite os dados', desc: 'Preencha o campo com o CEP, endereco ou coordenadas que deseja consultar.' },
              { step: '3', title: 'Resultado instantaneo', desc: 'O resultado aparece na hora, sem espera, sem cadastro, sem instalacao.' },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-sky-100 text-sky-700 font-bold text-lg mb-4">{s.step}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEO content */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Buscar CEP e Endereco Online Gratis</h2>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>O MapaFacil reune as melhores ferramentas de localizacao e enderecamento do Brasil em um so lugar. Consulte CEPs, encontre enderecos, calcule distancias e estime fretes sem precisar instalar nada. Todas as nossas ferramentas funcionam diretamente no navegador, em qualquer dispositivo.</p>
          <p>Nossa base de CEPs e atualizada diretamente da API dos Correios (ViaCEP), garantindo dados precisos e confiaveis. Seja para enviar encomendas, preencher cadastros ou calcular rotas, o MapaFacil tem a ferramenta certa para voce.</p>
          <p>Para empreendedores e desenvolvedores, oferecemos tambem o gerador de enderecos ficticios para testes de formularios e sistemas, alem da calculadora de frete estimado que ajuda a precificar entregas com base no peso e distancia.</p>
        </div>
      </section>

      <MultiAd position="bottom" className="max-w-5xl mx-auto px-4 mb-8" />
    </>
  )
}
