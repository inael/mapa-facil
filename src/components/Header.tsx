'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [open, setOpen] = useState(false)

  const links = [
    { href: '/cep', label: 'Buscar CEP' },
    { href: '/endereco', label: 'Buscar Endereco' },
    { href: '/distancia', label: 'Distancia' },
    { href: '/coordenadas', label: 'Coordenadas' },
    { href: '/endereco-ficticio', label: 'Endereco Ficticio' },
    { href: '/frete', label: 'Frete' },
    { href: '/blog', label: 'Blog' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-900 tracking-tight">
          Mapa<span className="text-sky-600">Facil</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors">{l.label}</Link>
          ))}
          <Link href="/cep" className="ml-2 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 px-4 py-2 text-sm font-medium text-white shadow-md hover:shadow-lg transition-all">
            Buscar CEP
          </Link>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-600 rounded-lg hover:bg-gray-50" aria-label="Menu">
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d={open ? 'M6 6l12 12M6 18L18 6' : 'M4 6h16M4 12h16M4 18h16'} /></svg>
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-gray-100 bg-white/95 backdrop-blur-lg px-4 pb-4 pt-2">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-lg py-2.5 px-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50">{l.label}</Link>
          ))}
        </nav>
      )}
    </header>
  )
}
