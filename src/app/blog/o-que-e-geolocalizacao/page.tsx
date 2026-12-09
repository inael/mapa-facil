import type { Metadata } from 'next'
import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'O Que e Geolocalizacao e Como Funciona | MapaFacil',
  description: 'Entenda como GPS, Wi-Fi e torres de celular trabalham juntos para saber sua localizacao. Privacidade e aplicacoes praticas.',
}

export default function ArtigoGeo() {
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Article', headline: 'O Que e Geolocalizacao e Como Funciona', datePublished: '2024-11-20', author: { '@type': 'Organization', name: 'MapaFacil' } }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 py-8">
        <nav className="text-sm text-gray-400 mb-4"><Link href="/" className="hover:text-primary-600">Inicio</Link> {' > '} <Link href="/blog" className="hover:text-primary-600">Blog</Link> {' > '} <span className="text-gray-600">Geolocalizacao</span></nav>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">O Que e Geolocalizacao e Como Funciona</h1>
        <time className="text-sm text-gray-400">20 de novembro de 2024</time>
        <div className="mt-6 prose prose-gray max-w-none">
          <p>Geolocalizacao e a tecnologia que permite determinar a posicao geografica de um dispositivo, como um celular, tablet ou computador. Ela e a base de aplicativos de mapas, transporte, delivery e redes sociais. Mas como exatamente seu celular sabe onde voce esta?</p>
          <h2>GPS: a base da geolocalizacao</h2>
          <p>O GPS (Global Positioning System) e um sistema de 31 satelites que orbitam a Terra. Seu celular recebe sinais de pelo menos 4 desses satelites e calcula sua posicao por triangulacao. A precisao e de 3 a 5 metros em condicoes ideais (ceu aberto, sem predios altos bloqueando o sinal).</p>
          <h2>Wi-Fi e Bluetooth</h2>
          <p>Em ambientes fechados onde o GPS nao funciona bem (shoppings, metros, predios), o celular usa redes Wi-Fi e beacons Bluetooth para estimar a posicao. Google e Apple mantem bases de dados gigantes com a localizacao de roteadores Wi-Fi publicos, permitindo triangulacao por sinal.</p>
          <MultiAd position="in-article" className="my-6" />
          <h2>Torres de celular</h2>
          <p>A triangulacao por torres de celular e o metodo menos preciso (100m a 1km) mas funciona em qualquer lugar com sinal de celular. O dispositivo mede a intensidade do sinal de 3 ou mais torres e calcula sua posicao aproximada. E usado como fallback quando GPS e Wi-Fi nao estao disponiveis.</p>
          <h2>Geolocalizacao no navegador</h2>
          <p>Sites podem solicitar sua localizacao via API de Geolocalizacao do navegador. Quando voce permite, o navegador combina GPS, Wi-Fi e IP para retornar suas coordenadas. Voce pode usar essas coordenadas em nossa <Link href="/coordenadas" className="text-primary-600 hover:underline">ferramenta de conversao</Link> para ver no formato DMS.</p>
          <h2>Privacidade e geolocalizacao</h2>
          <p>Sua localizacao e um dado sensivel protegido pela LGPD no Brasil. Aplicativos precisam pedir permissao antes de acessar o GPS, e voce pode revogar essa permissao a qualquer momento nas configuracoes do celular. Dicas: revise periodicamente quais apps tem acesso a localizacao, use "apenas enquanto uso" ao inves de "sempre", e desative servicos de localizacao quando nao estiver usando.</p>
          <h2>Aplicacoes praticas</h2>
          <p>A geolocalizacao e usada em navegacao GPS (Waze, Google Maps), aplicativos de transporte (Uber, 99), delivery (iFood, Rappi), redes sociais (check-in, stories com localizacao), rastreamento de encomendas, previsao do tempo localizada, e ate em jogos (Pokemon Go). Ela transformou a forma como interagimos com o mundo fisico atraves de dispositivos digitais.</p>
        </div>
        <MultiAd position="bottom" className="mt-8" />
      </article>
    </>
  )
}
