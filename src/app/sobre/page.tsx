import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Sobre | MapaFacil', description: 'Conheca o MapaFacil: ferramentas gratuitas de CEP, endereco e localizacao.' }

export default function SobrePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Sobre o MapaFacil</h1>
      <div className="prose prose-gray max-w-none">
        <p>O MapaFacil e uma plataforma brasileira de ferramentas online gratuitas focadas em CEP, endereco e localizacao. Nossa missao e simplificar consultas de endereco e calculos de distancia para todos os brasileiros.</p>
        <h2>Nossas ferramentas</h2>
        <ul>
          <li><strong>Buscar CEP</strong> - Encontre o endereco completo pelo CEP</li>
          <li><strong>Buscar Endereco</strong> - Encontre CEPs pelo nome da rua</li>
          <li><strong>Calcular Distancia</strong> - Distancia entre dois pontos GPS</li>
          <li><strong>Converter Coordenadas</strong> - Decimal para DMS e vice-versa</li>
          <li><strong>Endereco Ficticio</strong> - Enderecos aleatorios para testes</li>
          <li><strong>Estimar Frete</strong> - Calculo estimado de frete por peso e distancia</li>
        </ul>
        <h2>Fonte dos dados</h2>
        <p>Nossas consultas de CEP utilizam a API ViaCEP, que mantem os dados atualizados com a base dos Correios. Os calculos de distancia usam a formula de Haversine, padrao internacional para distancias geodesicas.</p>
        <h2>Equipe</h2>
        <p>Somos uma equipe brasileira de desenvolvedores comprometidos em criar ferramentas uteis e acessiveis. Nao exigimos cadastro e todas as ferramentas funcionam diretamente no navegador.</p>
      </div>
    </div>
  )
}
