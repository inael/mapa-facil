import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Termos de Uso | MapaFacil', description: 'Termos de uso do MapaFacil.' }

export default function TermosPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Termos de Uso</h1>
      <p className="text-sm text-gray-400 mb-8">Ultima atualizacao: 01 de dezembro de 2024</p>
      <div className="prose prose-gray max-w-none">
        <h2>1. Aceitacao</h2>
        <p>Ao utilizar o MapaFacil, voce concorda com estes termos.</p>
        <h2>2. Servico</h2>
        <p>Oferecemos ferramentas gratuitas de consulta de CEP, endereco e localizacao. Os dados de CEP vem da API ViaCEP e os calculos sao estimativas.</p>
        <h2>3. Limitacoes</h2>
        <p>Os resultados sao fornecidos "como estao". Distancias sao em linha reta (Haversine) e fretes sao estimativas. Nao garantimos precisao absoluta para fins comerciais.</p>
        <h2>4. Endereco ficticio</h2>
        <p>Os enderecos gerados pela ferramenta de endereco ficticio sao COMPLETAMENTE ALEATORIOS e nao devem ser usados em documentos oficiais, cadastros reais ou qualquer finalidade que nao seja teste de software.</p>
        <h2>5. Propriedade intelectual</h2>
        <p>O conteudo do MapaFacil e protegido por direitos autorais. E permitido compartilhar links.</p>
        <h2>6. Contato</h2>
        <p>Duvidas: contato@mapa.itbooster.com.br</p>
      </div>
    </div>
  )
}
