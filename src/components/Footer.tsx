import Link from 'next/link'

export default function Footer() {
  const tools = [
    { href: '/cep', label: 'Buscar CEP' },
    { href: '/endereco', label: 'Buscar Endereco' },
    { href: '/distancia', label: 'Calcular Distancia' },
    { href: '/coordenadas', label: 'Coordenadas' },
    { href: '/endereco-ficticio', label: 'Endereco Ficticio' },
    { href: '/frete', label: 'Estimar Frete' },
  ]

  const crossLinks = [
  { label: 'CalculaFacil', href: 'https://calcula.itbooster.com.br' },
  { label: 'PDFRapido', href: 'https://pdf.itbooster.com.br' },
  { label: 'SaudeFacil', href: 'https://saude.itbooster.com.br' },
  { label: 'QRFacil', href: 'https://qr.itbooster.com.br' },
  { label: 'SenhaSegura', href: 'https://senha.itbooster.com.br' },
  { label: 'ConverteFacil', href: 'https://converte.itbooster.com.br' },
  { label: 'TextoFacil', href: 'https://texto.itbooster.com.br' },
  { label: 'DataFacil', href: 'https://data.itbooster.com.br' },
  { label: 'ValidaFacil', href: 'https://valida.itbooster.com.br' },
  { label: 'CoresFacil', href: 'https://cores.itbooster.com.br' },
  { label: 'JogosFacil', href: 'https://jogos.itbooster.com.br' },
  { label: 'DescontoFacil', href: 'https://desconto.itbooster.com.br' },
  { label: 'TimerFacil', href: 'https://timer.itbooster.com.br' },
  { label: 'AudioFacil', href: 'https://audio.itbooster.com.br' },
  { label: 'CurriculoFacil', href: 'https://curriculo.itbooster.com.br' },
  { label: 'SorteioFacil', href: 'https://sorteio.itbooster.com.br' },
  { label: 'GeradorFacil', href: 'https://gerador.itbooster.com.br' },
  { label: 'NotaFacil', href: 'https://nota.itbooster.com.br' },
  { label: 'ImagemFacil', href: 'https://imagem.itbooster.com.br' },
  { label: 'LegendaFacil', href: 'https://legenda-facil-kp2vwf7lg-inaels-projects-f2dcb9b7.vercel.app' },
]

  return (
    <footer className="bg-gray-900 text-gray-400 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white font-semibold mb-3">MapaFacil</h3>
          <p className="text-sm">Ferramentas de CEP e localizacao online gratis sem cadastro.</p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Ferramentas</h4>
          <ul className="space-y-1">
            {tools.map((t) => <li key={t.href}><Link href={t.href} className="text-sm hover:text-white transition-colors">{t.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Institucional</h4>
          <ul className="space-y-1">
            <li><Link href="/sobre" className="text-sm hover:text-white transition-colors">Sobre</Link></li>
            <li><Link href="/privacidade" className="text-sm hover:text-white transition-colors">Privacidade</Link></li>
            <li><Link href="/termos" className="text-sm hover:text-white transition-colors">Termos</Link></li>
            <li><Link href="/blog" className="text-sm hover:text-white transition-colors">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Nossas ferramentas</h4>
          <ul className="space-y-1">
            {crossLinks.map((c) => <li key={c.href}><a href={c.href} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-white transition-colors">{c.label}</a></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 py-4 text-center text-xs">&copy; {new Date().getFullYear()} MapaFacil. Todos os direitos reservados.</div>
    </footer>
  )
}
