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
  { label: 'CalculaFacil', href: 'https://calcula-facil-ckd.pages.dev' },
  { label: 'PDFRapido', href: 'https://pdf-rapido.pages.dev' },
  { label: 'SaudeFacil', href: 'https://saude-facil.pages.dev' },
  { label: 'QRFacil', href: 'https://qr-facil-4qf.pages.dev' },
  { label: 'SenhaSegura', href: 'https://senha-segura.pages.dev' },
  { label: 'ConverteFacil', href: 'https://converte-facil-cso.pages.dev' },
  { label: 'TextoFacil', href: 'https://texto-facil-9h3.pages.dev' },
  { label: 'DataFacil', href: 'https://data-facil.pages.dev' },
  { label: 'ValidaFacil', href: 'https://valida-facil.pages.dev' },
  { label: 'CoresFacil', href: 'https://cores-facil.pages.dev' },
  { label: 'JogosFacil', href: 'https://jogos-facil.pages.dev' },
  { label: 'DescontoFacil', href: 'https://desconto-facil.pages.dev' },
  { label: 'TimerFacil', href: 'https://timer-facil.pages.dev' },
  { label: 'AudioFacil', href: 'https://audio-facil.pages.dev' },
  { label: 'CurriculoFacil', href: 'https://curriculo-facil-36r.pages.dev' },
  { label: 'SorteioFacil', href: 'https://sorteio-facil.pages.dev' },
  { label: 'GeradorFacil', href: 'https://gerador-facil.pages.dev' },
  { label: 'NotaFacil', href: 'https://nota-facil-6q5.pages.dev' },
  { label: 'ImagemFacil', href: 'https://imagem-facil.pages.dev' },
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
