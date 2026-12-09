import type { Metadata } from 'next'
import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'CEP, Logradouro e Endereco: Qual a Diferenca? | MapaFacil',
  description: 'Entenda a diferenca entre CEP, logradouro, complemento e os demais campos do enderecamento postal brasileiro.',
}

export default function ArtigoLogradouro() {
  const jsonLd = { '@context': 'https://schema.org', '@type': 'Article', headline: 'CEP, Logradouro e Endereco: Qual a Diferenca?', datePublished: '2024-11-28', author: { '@type': 'Organization', name: 'MapaFacil' } }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="max-w-3xl mx-auto px-4 py-8">
        <nav className="text-sm text-gray-400 mb-4"><Link href="/" className="hover:text-primary-600">Inicio</Link> {' > '} <Link href="/blog" className="hover:text-primary-600">Blog</Link> {' > '} <span className="text-gray-600">CEP vs Logradouro</span></nav>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">CEP, Logradouro e Endereco: Qual a Diferenca?</h1>
        <time className="text-sm text-gray-400">28 de novembro de 2024</time>
        <div className="mt-6 prose prose-gray max-w-none">
          <p>Ao preencher formularios de cadastro, voce provavelmente ja se deparou com campos como "logradouro", "complemento" e "CEP". Muitas pessoas confundem esses termos. Vamos esclarecer cada um deles de forma simples e direta.</p>
          <h2>CEP - Codigo de Enderecamento Postal</h2>
          <p>O CEP e um codigo numerico de 8 digitos criado pelos Correios para organizar a entrega de correspondencias. Ele identifica uma regiao, bairro ou ate uma rua especifica. Nao e o endereco em si, mas um codigo que aponta para um endereco ou faixa de enderecos.</p>
          <h2>Logradouro</h2>
          <p>Logradouro e o nome tecnico para "via publica". Inclui ruas, avenidas, travessas, alamedas, pracas, rodovias e qualquer tipo de via que tenha nome oficial. Quando um formulario pede o "logradouro", ele quer o nome completo da rua ou avenida, geralmente sem o numero.</p>
          <MultiAd position="in-article" className="my-6" />
          <h2>Complemento</h2>
          <p>O complemento e a informacao adicional que identifica exatamente onde voce esta dentro de um endereco. Pode ser apartamento, bloco, sala, andar, loja, casa dos fundos, etc. Nem todo endereco precisa de complemento. Se voce mora em uma casa com numero proprio na rua, o complemento pode ficar vazio.</p>
          <h2>Bairro</h2>
          <p>O bairro e a subdivisao informal do municipio. Nao tem valor juridico como o distrito, mas e amplamente usado no enderecamento. Um mesmo CEP pode cobrir parte de um bairro ou varios bairros proximos.</p>
          <h2>Endereco completo</h2>
          <p>O endereco completo e a juncao de todos os campos: Logradouro + Numero + Complemento + Bairro + Cidade + UF + CEP. Exemplo: Rua das Flores, 123, Apto 45 - Centro, Sao Paulo/SP - CEP 01001-000. Use nossa <Link href="/cep" className="text-primary-600 hover:underline">busca de CEP</Link> para preencher automaticamente logradouro, bairro, cidade e UF a partir do CEP.</p>
          <h2>Distrito vs Bairro</h2>
          <p>Diferente do bairro, o distrito e uma divisao oficial do municipio com valor juridico. Cidades grandes como Sao Paulo sao divididas em distritos (como Se, Liberdade, Pinheiros), que por sua vez contêm varios bairros. No enderecamento postal, usa-se o bairro, nao o distrito.</p>
        </div>
        <MultiAd position="bottom" className="mt-8" />
      </article>
    </>
  )
}
