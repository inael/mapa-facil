'use client'

import { useState } from 'react'
import MultiAd from '@/components/MultiAd'
import Link from 'next/link'

function decimalToDms(decimal: number, isLat: boolean) {
  const abs = Math.abs(decimal)
  const d = Math.floor(abs)
  const minFloat = (abs - d) * 60
  const m = Math.floor(minFloat)
  const s = (minFloat - m) * 60
  const dir = isLat ? (decimal >= 0 ? 'N' : 'S') : (decimal >= 0 ? 'E' : 'W')
  return { d, m, s: parseFloat(s.toFixed(4)), dir }
}

function dmsToDecimal(d: number, m: number, s: number, dir: string): number {
  const decimal = d + m / 60 + s / 3600
  return (dir === 'S' || dir === 'W') ? -decimal : decimal
}

export default function CoordenadasPage() {
  const [modo, setModo] = useState<'dec2dms' | 'dms2dec'>('dec2dms')
  const [latDec, setLatDec] = useState('')
  const [lonDec, setLonDec] = useState('')
  const [latD, setLatD] = useState(''); const [latM, setLatM] = useState(''); const [latS, setLatS] = useState(''); const [latDir, setLatDir] = useState('S')
  const [lonD, setLonD] = useState(''); const [lonM, setLonM] = useState(''); const [lonS, setLonS] = useState(''); const [lonDir, setLonDir] = useState('W')

  const latDecNum = parseFloat(latDec); const lonDecNum = parseFloat(lonDec)
  const latDmsResult = !isNaN(latDecNum) ? decimalToDms(latDecNum, true) : null
  const lonDmsResult = !isNaN(lonDecNum) ? decimalToDms(lonDecNum, false) : null

  const latDecResult = (latD && latM) ? dmsToDecimal(parseFloat(latD) || 0, parseFloat(latM) || 0, parseFloat(latS) || 0, latDir) : null
  const lonDecResult = (lonD && lonM) ? dmsToDecimal(parseFloat(lonD) || 0, parseFloat(lonM) || 0, parseFloat(lonS) || 0, lonDir) : null

  return (
    <>
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-2">Conversor de Coordenadas GPS</h1>
          <p className="text-primary-100">Converta entre graus decimais e graus/minutos/segundos (DMS)</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-4">
          <button onClick={() => setModo('dec2dms')} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${modo === 'dec2dms' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'}`}>Decimal → DMS</button>
          <button onClick={() => setModo('dms2dec')} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${modo === 'dms2dec' ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600'}`}>DMS → Decimal</button>
        </div>

        {modo === 'dec2dms' ? (
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Latitude (decimal)</label>
                <input type="number" value={latDec} onChange={(e) => setLatDec(e.target.value)} placeholder="-23.5505" step="any" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Longitude (decimal)</label>
                <input type="number" value={lonDec} onChange={(e) => setLonDec(e.target.value)} placeholder="-46.6333" step="any" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
              </div>
            </div>
            {latDmsResult && lonDmsResult && (
              <div className="mt-6 bg-primary-50 border border-primary-200 rounded-xl p-6">
                <p className="text-sm text-gray-500 mb-2">Resultado DMS:</p>
                <p className="text-lg font-bold text-gray-900">{latDmsResult.d}° {latDmsResult.m}' {latDmsResult.s}" {latDmsResult.dir}</p>
                <p className="text-lg font-bold text-gray-900">{lonDmsResult.d}° {lonDmsResult.m}' {lonDmsResult.s}" {lonDmsResult.dir}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <p className="text-sm font-medium text-gray-700 mb-3">Latitude</p>
            <div className="grid grid-cols-4 gap-2 mb-4">
              <input type="number" value={latD} onChange={(e) => setLatD(e.target.value)} placeholder="Graus" className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              <input type="number" value={latM} onChange={(e) => setLatM(e.target.value)} placeholder="Min" className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              <input type="number" value={latS} onChange={(e) => setLatS(e.target.value)} placeholder="Seg" step="any" className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              <select value={latDir} onChange={(e) => setLatDir(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500">
                <option value="N">N</option><option value="S">S</option>
              </select>
            </div>
            <p className="text-sm font-medium text-gray-700 mb-3">Longitude</p>
            <div className="grid grid-cols-4 gap-2">
              <input type="number" value={lonD} onChange={(e) => setLonD(e.target.value)} placeholder="Graus" className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              <input type="number" value={lonM} onChange={(e) => setLonM(e.target.value)} placeholder="Min" className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              <input type="number" value={lonS} onChange={(e) => setLonS(e.target.value)} placeholder="Seg" step="any" className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500" />
              <select value={lonDir} onChange={(e) => setLonDir(e.target.value)} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500">
                <option value="E">E</option><option value="W">W</option>
              </select>
            </div>
            {latDecResult !== null && lonDecResult !== null && (
              <div className="mt-6 bg-primary-50 border border-primary-200 rounded-xl p-6">
                <p className="text-sm text-gray-500 mb-2">Resultado decimal:</p>
                <p className="text-lg font-bold text-gray-900">Lat: {latDecResult.toFixed(6)}</p>
                <p className="text-lg font-bold text-gray-900">Lon: {lonDecResult.toFixed(6)}</p>
              </div>
            )}
          </div>
        )}

        <MultiAd position="middle" className="mt-8" />

        <div className="mt-8 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold text-gray-900">Formatos de coordenadas GPS</h2>
          <p>Existem dois formatos principais de coordenadas: Graus Decimais (DD), como -23.5505, -46.6333, usado pelo Google Maps e a maioria dos aplicativos modernos; e Graus, Minutos e Segundos (DMS), como 23°33'1.8"S, 46°37'59.88"W, usado em cartografia e navegacao tradicional. Ambos representam o mesmo ponto, apenas em notacoes diferentes.</p>
          <h3 className="text-lg font-semibold text-gray-900">Veja tambem</h3>
          <ul>
            <li><Link href="/distancia" className="text-primary-600 hover:underline">Calcular Distancia entre pontos</Link></li>
            <li><Link href="/cep" className="text-primary-600 hover:underline">Buscar CEP</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}
