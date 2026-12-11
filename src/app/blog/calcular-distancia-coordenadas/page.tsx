import type { Metadata } from 'next'
import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Como Calcular Distancia Entre Coordenadas GPS | MapaFacil',
  description: 'Aprenda a formula Haversine para calcular distancia entre dois pontos usando latitude e longitude, com exemplos praticos.',
}

export default function ArtigoDistancia() {
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Article', headline: 'Como Calcular Distancia Entre Coordenadas GPS', datePublished: '2024-11-25', author: { '@type': 'Organization', name: 'MapaFacil' } }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 py-8">
        <nav className="text-sm text-gray-400 mb-4"><Link href="/" className="hover:text-primary-600">Inicio</Link> {' > '} <Link href="/blog" className="hover:text-primary-600">Blog</Link> {' > '} <span className="text-gray-600">Calcular Distancia</span></nav>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Como Calcular Distancia Entre Coordenadas GPS</h1>
        <time className="text-sm text-gray-400">25 de novembro de 2024</time>
        <div className="mt-6 prose prose-gray max-w-none">
          <p>Calcular a distancia entre dois pontos na superficie da Terra nao e tao simples quanto medir uma linha reta no mapa. Como a Terra e esferica, precisamos de uma formula que considere a curvatura do planeta. A mais usada e a formula de Haversine.</p>
          <h2>A formula de Haversine</h2>
          <p>A formula de Haversine calcula a distancia do arco maior (great-circle distance) entre dois pontos em uma esfera. Ela recebe as coordenadas de latitude e longitude de dois pontos e retorna a distancia em quilometros. E a mesma formula usada em GPS, aviacao e navegacao maritima.</p>
          <p>A formula matematica e: a = sin²(dlat/2) + cos(lat1) · cos(lat2) · sin²(dlon/2), seguida de c = 2 · atan2(raiz(a), raiz(1-a)) e d = R · c, onde R e o raio da Terra (6.371 km).</p>
          <MultiAd position="in-article" className="my-6" />
          <h2>Exemplo pratico: Sao Paulo a Rio de Janeiro</h2>
          <p>Coordenadas de Sao Paulo: -23.5505, -46.6333. Coordenadas do Rio: -22.9068, -43.1729. Aplicando a formula Haversine, a distancia em linha reta e de aproximadamente 358 km. Por estrada, a distancia e de cerca de 430 km (Via Dutra). Use nossa <Link href="/distancia" className="text-primary-600 hover:underline">calculadora de distancia</Link> para testar com suas proprias coordenadas.</p>
          <h2>Distancia em linha reta vs por estrada</h2>
          <p>A formula Haversine calcula a distancia em linha reta (como um aviao voaria). A distancia por estrada e sempre maior porque as rodovias fazem curvas, desvios por montanhas e contornam obstaculos. Em media, a distancia rodoviaria e 20% a 40% maior que a distancia em linha reta.</p>
          <h2>Como encontrar coordenadas</h2>
          <p>No Google Maps, clique com o botao direito em qualquer ponto e as coordenadas aparecem. Voce tambem pode usar nossa ferramenta de <Link href="/coordenadas" className="text-primary-600 hover:underline">conversao de coordenadas</Link> para converter entre formatos decimal e DMS (graus, minutos, segundos).</p>
          <h2>Precisao da formula</h2>
          <p>A Haversine assume que a Terra e uma esfera perfeita, o que introduz um erro de ate 0,3% (a Terra e um elipsoide achatado nos polos). Para aplicacoes que exigem precisao milimetrica, usa-se a formula de Vincenty, que considera o achatamento. Para distancias entre cidades e uso cotidiano, a Haversine e mais que suficiente.</p>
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
