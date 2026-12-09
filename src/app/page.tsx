import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  { href: '/cep', title: 'Buscar CEP', desc: 'Digite o CEP e encontre o endereco completo instantaneamente.' },
  { href: '/endereco', title: 'Buscar Endereco', desc: 'Encontre CEPs a partir do nome da rua, cidade e estado.' },
  { href: '/distancia', title: 'Calcular Distancia', desc: 'Calcule a distancia em km entre dois pontos usando coordenadas.' },
  { href: '/coordenadas', title: 'Converter Coordenadas', desc: 'Converta entre graus decimais e graus/minutos/segundos (DMS).' },
  { href: '/endereco-ficticio', title: 'Endereco Ficticio', desc: 'Gere enderecos brasileiros aleatorios para testes e cadastros.' },
  { href: '/frete', title: 'Estimar Frete', desc: 'Calcule o valor estimado do frete por peso e distancia.' },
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

      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">MapaFacil</h1>
          <p className="text-xl text-primary-100 mb-2">Ferramentas de CEP, endereco e localizacao</p>
          <p className="text-primary-200">100% gratis, sem cadastro, direto no navegador</p>
        </div>
      </section>

      <MultiAd position="top" className="max-w-4xl mx-auto mt-6 px-4" />

      <section className="max-w-4xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tools.map((t) => (
            <Link key={t.href} href={t.href} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-primary-300 transition-all group">
              <h2 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 mb-2">{t.title}</h2>
              <p className="text-sm text-gray-500">{t.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <MultiAd position="middle" className="max-w-4xl mx-auto px-4" />

      <section className="max-w-3xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Buscar CEP e Endereco Online Gratis</h2>
        <p className="text-gray-600 mb-4">O MapaFacil reune as melhores ferramentas de localizacao e enderecamento do Brasil em um so lugar. Consulte CEPs, encontre enderecos, calcule distancias e estime fretes sem precisar instalar nada. Todas as nossas ferramentas funcionam diretamente no navegador, em qualquer dispositivo.</p>
        <p className="text-gray-600 mb-4">Nossa base de CEPs e atualizada diretamente da API dos Correios (ViaCEP), garantindo dados precisos e confiáveis. Seja para enviar encomendas, preencher cadastros ou calcular rotas, o MapaFacil tem a ferramenta certa para voce.</p>
        <p className="text-gray-600">Para empreendedores e desenvolvedores, oferecemos tambem o gerador de enderecos ficticios para testes de formularios e sistemas, alem da calculadora de frete estimado que ajuda a precificar entregas com base no peso e distancia.</p>
      </section>

      <MultiAd position="bottom" className="max-w-4xl mx-auto px-4 mb-8" />
    </>
  )
}
