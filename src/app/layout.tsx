import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'MapaFacil - Buscar CEP, Endereco e Distancia Online Gratis',
  description: 'Ferramentas gratuitas de localizacao: buscar CEP, encontrar endereco, calcular distancia, converter coordenadas, gerar endereco ficticio e estimar frete. Sem cadastro.',
  keywords: 'buscar cep, consultar cep, buscar endereco por cep, calcular distancia, coordenadas gps, cep gratis, frete estimado',
  authors: [{ name: 'MapaFacil' }],
  openGraph: {
    title: 'MapaFacil - Buscar CEP e Endereco Online Gratis',
    description: 'Ferramentas gratuitas de localizacao: CEP, endereco, distancia, coordenadas e frete.',
    url: 'https://mapa.itbooster.com.br',
    siteName: 'MapaFacil',
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MapaFacil - Buscar CEP e Endereco Gratis',
    description: 'Ferramentas de localizacao online sem cadastro.',
  },
  metadataBase: new URL("https://mapa.itbooster.com.br"),
  alternates: {
    canonical: 'https://mapa.itbooster.com.br',
    languages: { 'pt-BR': 'https://mapa.itbooster.com.br' },
  },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'MapaFacil',
    url: 'https://mapa.itbooster.com.br',
    description: 'Ferramentas online gratuitas de CEP, endereco e localizacao.',
  }

  return (
    <html lang="pt-BR">
      <head>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6549371812887411" crossOrigin="anonymous" />
        <meta name="google-site-verification" content="g2j9tWloBrGZ-oCb6MY8FrrmECMt99GC-n6wikiCKHE" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PWWWYZNG3G" />
        <script dangerouslySetInnerHTML={{ __html: 'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-PWWWYZNG3G");' }} />
        <link rel="dns-prefetch" href="//pagead2.googlesyndication.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900 font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
