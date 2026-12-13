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
    { label: 'SenhaSegura', href: 'https://senha.itbooster.com.br' },
    { label: 'AudioFacil', href: 'https://audio.itbooster.com.br' },
    { label: 'CalculaFacil', href: 'https://calcula.itbooster.com.br' },
    { label: 'ConverteFacil', href: 'https://converte.itbooster.com.br' },
    { label: 'CoresFacil', href: 'https://cores.itbooster.com.br' },
    { label: 'CurriculoFacil', href: 'https://curriculo.itbooster.com.br' },
    { label: 'DataFacil', href: 'https://data.itbooster.com.br' },
    { label: 'DescontoFacil', href: 'https://desconto.itbooster.com.br' },
    { label: 'GeradorFacil', href: 'https://gerador.itbooster.com.br' },
    { label: 'ImagemFacil', href: 'https://imagem.itbooster.com.br' },
    { label: 'JogosFacil', href: 'https://jogos.itbooster.com.br' },
    { label: 'LegendaFacil', href: 'https://legenda.itbooster.com.br' },
    { label: 'NotaFacil', href: 'https://nota.itbooster.com.br' },
    { label: 'PDFRapido', href: 'https://pdf.itbooster.com.br' },
    { label: 'QRFacil', href: 'https://qr.itbooster.com.br' },
    { label: 'SaudeFacil', href: 'https://saude.itbooster.com.br' },
    { label: 'SorteioFacil', href: 'https://sorteio.itbooster.com.br' },
    { label: 'TextoFacil', href: 'https://texto.itbooster.com.br' },
    { label: 'TimerFacil', href: 'https://timer.itbooster.com.br' },
    { label: 'ValidaFacil', href: 'https://valida.itbooster.com.br' },
  ]

  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-teal-600 to-emerald-600">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </div>
              <span className="text-base font-bold text-gray-900">MapaFacil</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Ferramentas de CEP e localizacao online gratis sem cadastro.
            </p>
          </div>

          {/* Ferramentas */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Ferramentas</h4>
            <ul className="space-y-2">
              {tools.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className="text-sm text-gray-500 hover:text-teal-600 transition-colors">
                    {t.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Institucional */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Institucional</h4>
            <ul className="space-y-2">
              <li><Link href="/sobre" className="text-sm text-gray-500 hover:text-teal-600 transition-colors">Sobre</Link></li>
              <li><Link href="/privacidade" className="text-sm text-gray-500 hover:text-teal-600 transition-colors">Privacidade</Link></li>
              <li><Link href="/termos" className="text-sm text-gray-500 hover:text-teal-600 transition-colors">Termos</Link></li>
              <li><Link href="/blog" className="text-sm text-gray-500 hover:text-teal-600 transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Mais Ferramentas */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Mais Ferramentas</h4>
            <div className="flex flex-wrap gap-1.5">
              {crossLinks.map((c) => (
                <a
                  key={c.href}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-gray-100 text-gray-600 rounded-full px-3 py-1 text-xs font-medium hover:bg-teal-50 hover:text-teal-600 transition-colors"
                >
                  {c.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} MapaFacil. Todos os direitos reservados.</p>
          <p className="text-xs text-gray-400">
            Feito com cuidado por{' '}
            <a href="https://itbooster.com.br" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-teal-600 transition-colors">
              IT Booster
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
