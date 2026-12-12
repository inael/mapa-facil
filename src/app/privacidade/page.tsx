import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Politica de Privacidade | MapaFacil', description: 'Politica de privacidade do MapaFacil conforme a LGPD.' }

export default function PrivacidadePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Politica de Privacidade</h1>
      <p className="text-sm text-gray-400 mb-8">Ultima atualizacao: 01 de dezembro de 2024</p>
      <div className="prose prose-gray max-w-none">
        <h2>1. Informacoes que coletamos</h2>
        <p>O MapaFacil nao coleta dados pessoais. As buscas de CEP sao enviadas diretamente do seu navegador para a API ViaCEP, sem passar pelos nossos servidores. Calculos de distancia, coordenadas e frete sao processados localmente no seu dispositivo.</p>
        <h2>2. Cookies</h2>
        <p>Utilizamos cookies de terceiros para publicidade (Google AdSense) e analytics (Google Analytics). Voce pode gerenciar preferencias em adssettings.google.com.</p>
        <h2>3. Seus direitos (LGPD)</h2>
        <p>Conforme a Lei 13.709/2018, voce tem direito a acesso, correcao, exclusao e portabilidade dos seus dados. Como nao armazenamos dados pessoais, esses direitos se aplicam aos cookies de terceiros.</p>
        <h2>4. Contato</h2>
        <p>Duvidas: contato@mapa.itbooster.com.br</p>
      </div>
    </div>
  )
}
