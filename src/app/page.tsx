import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  {
    href: '/cep',
    title: 'Buscar CEP',
    desc: 'Digite o CEP e encontre o endereco completo instantaneamente.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    href: '/endereco',
    title: 'Buscar Endereco',
    desc: 'Encontre CEPs a partir do nome da rua, cidade e estado.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    href: '/distancia',
    title: 'Calcular Distancia',
    desc: 'Calcule a distancia em km entre dois pontos usando coordenadas.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 6L6 18" />
        <circle cx="6" cy="6" r="3" />
        <circle cx="18" cy="18" r="3" />
      </svg>
    ),
  },
  {
    href: '/coordenadas',
    title: 'Converter Coordenadas',
    desc: 'Converta entre graus decimais e graus/minutos/segundos (DMS).',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
  },
  {
    href: '/endereco-ficticio',
    title: 'Endereco Ficticio',
    desc: 'Gere enderecos brasileiros aleatorios para testes e cadastros.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M7 8h2m2 0h2" />
        <path d="M7 11h6" />
      </svg>
    ),
  },
  {
    href: '/frete',
    title: 'Estimar Frete',
    desc: 'Calcule o valor estimado do frete por peso e distancia.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="1" />
        <path d="M16 8h4l3 3v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
]

const features = [
  {
    title: 'Base dos Correios',
    desc: 'Dados atualizados diretamente da API dos Correios (ViaCEP) com precisao e confiabilidade.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Resultado Instantaneo',
    desc: 'Consultas processadas em milissegundos. Sem filas, sem espera, sem limites de uso.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    title: 'Sem Cadastro',
    desc: 'Use todas as ferramentas agora mesmo. Sem criar conta, sem fornecer dados pessoais.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
]

const faqItems = [
  { q: 'Como buscar CEP gratis?', a: 'Use nossa ferramenta Buscar CEP. Basta digitar o CEP de 8 digitos e o endereco completo aparece instantaneamente, sem cadastro.' },
  { q: 'Como encontrar o CEP de um endereco?', a: 'Use a ferramenta Buscar Endereco. Informe o nome da rua, cidade e estado para encontrar todos os CEPs correspondentes.' },
  { q: 'Como calcular distancia entre duas cidades?', a: 'Use a Calculadora de Distancia com as coordenadas de latitude e longitude de cada ponto. A ferramenta calcula a distancia em linha reta usando a formula Haversine.' },
  { q: 'O MapaFacil e gratuito?', a: 'Sim, todas as ferramentas sao 100% gratuitas, sem cadastro e sem limites de uso. Funciona direto no navegador.' },
  { q: 'De onde vem os dados de CEP?', a: 'Utilizamos a API ViaCEP, que consulta a base oficial dos Correios, garantindo dados atualizados e confiaveis.' },
]

const badges = [
  { label: '100% Gratuito', icon: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
  ) },
  { label: 'Sem Cadastro', icon: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
  ) },
  { label: 'No Navegador', icon: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
  ) },
  { label: 'Dados dos Correios', icon: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg>
  ) },
]

export default function Home() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-teal-50/80 via-white to-emerald-50/40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(20,184,166,0.08),transparent)]" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center">
          <div className="inline-flex items-center rounded-full bg-teal-100 border border-teal-200 px-4 py-1.5 text-sm font-medium text-teal-700 mb-6 animate-fade-in">
            <svg className="w-4 h-4 mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            100% gratuito &mdash; sem cadastro
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 animate-slide-up">
            CEP, Endereco e Distancia
            <br />
            <span className="text-gradient">em Segundos</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-600 leading-relaxed mb-8 animate-slide-up">
            Busque CEPs, encontre enderecos, calcule distancias e estime fretes. 100% gratis, sem cadastro, direto no navegador.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10 animate-slide-up">
            <Link
              href="/cep"
              className="inline-flex items-center rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-teal-500/25 hover:shadow-xl hover:shadow-teal-500/30 hover:-translate-y-0.5 transition-all"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
              Buscar CEP Agora
            </Link>
            <Link
              href="/distancia"
              className="inline-flex items-center rounded-xl bg-white border border-gray-200 px-8 py-3.5 text-base font-semibold text-gray-700 shadow-sm hover:shadow-md hover:border-teal-300 hover:-translate-y-0.5 transition-all"
            >
              Calcular Distancia
            </Link>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 animate-fade-in">
            {badges.map((b) => (
              <span key={b.label} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-gray-200 px-3.5 py-1.5 text-sm text-gray-600 shadow-sm">
                <span className="text-teal-600">{b.icon}</span> {b.label}
              </span>
            ))}
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400 animate-fade-in">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
              Dados oficiais dos Correios
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
              Resultado em milissegundos
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0110 0v4" /></svg>
              Sem coleta de dados pessoais
            </div>
          </div>
        </div>
      </section>

      <MultiAd position="top" className="max-w-5xl mx-auto mt-4 px-4" />

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Por que usar o MapaFacil?</h2>
          <p className="text-gray-600 max-w-xl mx-auto">Ferramentas de localizacao confiaveis, rapidas e sem burocracia.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f) => (
            <div key={f.title} className="text-center p-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 mb-5">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools Grid */}
      <section className="bg-gray-50/50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Todas as Ferramentas</h2>
            <p className="text-gray-600 max-w-xl mx-auto">Escolha a ferramenta que voce precisa. Todas funcionam instantaneamente no navegador.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-sm card-hover hover:shadow-xl hover:border-teal-200"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal-50 mb-4">
                  <div className="text-teal-600 group-hover:scale-110 transition-transform">
                    {t.icon}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-teal-600 mb-2 transition-colors">{t.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{t.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <MultiAd position="middle" className="max-w-5xl mx-auto px-4 mt-8" />

      {/* How it works */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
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
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 text-white font-bold text-lg mb-4 shadow-lg shadow-teal-500/20">
                {s.step}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-gray-50/50 border-y border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Perguntas Frequentes</h2>
            <p className="text-gray-600">Tire suas duvidas sobre o MapaFacil</p>
          </div>
          <div className="space-y-4">
            {faqItems.map((f, i) => (
              <details key={i} className="group bg-white rounded-2xl border border-gray-100 shadow-sm">
                <summary className="flex items-center justify-between cursor-pointer px-6 py-5 text-base font-semibold text-gray-900 select-none">
                  {f.q}
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0 ml-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
                </summary>
                <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed">
                  {f.a}
                </div>
              </details>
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

      {/* CTA Final */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-teal-600 to-emerald-600 px-8 py-16 text-center shadow-2xl shadow-teal-500/20">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_120%,rgba(255,255,255,0.15),transparent)]" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Pronto para comecar?</h2>
            <p className="text-teal-100 text-lg mb-8 max-w-xl mx-auto">Busque CEPs, enderecos e distancias agora mesmo. Sem cadastro, sem instalacao.</p>
            <Link
              href="/cep"
              className="inline-flex items-center rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-teal-700 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>
              Buscar CEP Agora
            </Link>
          </div>
        </div>
      </section>

      <MultiAd position="bottom" className="max-w-5xl mx-auto px-4 my-8" />
    </>
  )
}
