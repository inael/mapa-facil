import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog - Dicas de CEP, Endereco e Localizacao | MapaFacil',
  description: 'Artigos sobre como buscar CEP, encontrar enderecos, calcular distancias e entender geolocalizacao no Brasil.',
}

const artigos = [
  { slug: 'como-buscar-cep', titulo: 'Como Buscar CEP: Guia Completo 2024', resumo: 'Aprenda todas as formas de encontrar um CEP no Brasil.', data: '2024-12-01' },
  { slug: 'diferenca-cep-logradouro', titulo: 'CEP, Logradouro e Endereco: Qual a Diferenca?', resumo: 'Entenda os termos usados no enderecamento postal brasileiro.', data: '2024-11-28' },
  { slug: 'calcular-distancia-coordenadas', titulo: 'Como Calcular Distancia Entre Coordenadas GPS', resumo: 'Formula Haversine explicada com exemplos praticos.', data: '2024-11-25' },
  { slug: 'o-que-e-geolocalizacao', titulo: 'O Que e Geolocalizacao e Como Funciona', resumo: 'GPS, triangulacao e como seu celular sabe onde voce esta.', data: '2024-11-20' },
  { slug: 'como-funciona-frete-transportadoras', titulo: 'Como Funciona o Calculo de Frete nas Transportadoras', resumo: 'Peso real vs cubado, tabela de precos e dicas para economizar.', data: '2024-11-15' },
]

export default function BlogPage() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-2">Blog MapaFacil</h1>
          <p className="text-primary-100">Dicas sobre CEP, endereco e localizacao</p>
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
        {artigos.map((a) => (
          <Link key={a.slug} href={`/blog/${a.slug}`} className="block bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-primary-300 transition-all">
            <time className="text-xs text-gray-400">{new Date(a.data).toLocaleDateString('pt-BR')}</time>
            <h2 className="text-xl font-bold text-gray-900 mt-1 mb-2">{a.titulo}</h2>
            <p className="text-gray-600 text-sm">{a.resumo}</p>
            <span className="inline-block mt-3 text-primary-600 text-sm font-medium">Ler artigo →</span>
          </Link>
        ))}
      </div>
    </>
  )
}
