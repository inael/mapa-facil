'use client'

import { useState } from 'react'
import MultiAd from '@/components/MultiAd'
import Link from 'next/link'

function haversine(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

export default function DistanciaPage() {
  const [lat1, setLat1] = useState('')
  const [lon1, setLon1] = useState('')
  const [lat2, setLat2] = useState('')
  const [lon2, setLon2] = useState('')

  const l1 = parseFloat(lat1); const o1 = parseFloat(lon1)
  const l2 = parseFloat(lat2); const o2 = parseFloat(lon2)
  const valido = !isNaN(l1) && !isNaN(o1) && !isNaN(l2) && !isNaN(o2)
  const dist = valido ? haversine(l1, o1, l2, o2) : 0

  const cidadesComuns = [
    { nome: 'SP-RJ', lat1: -23.5505, lon1: -46.6333, lat2: -22.9068, lon2: -43.1729 },
    { nome: 'SP-BH', lat1: -23.5505, lon1: -46.6333, lat2: -19.9167, lon2: -43.9345 },
    { nome: 'SP-BSB', lat1: -23.5505, lon1: -46.6333, lat2: -15.7975, lon2: -47.8919 },
  ]

  return (
    <>
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-2">Calcular Distancia entre Dois Pontos</h1>
          <p className="text-primary-100">Distancia em linha reta usando coordenadas GPS</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="mb-4">
            <p className="text-sm text-gray-500 mb-2">Atalhos:</p>
            <div className="flex gap-2 flex-wrap">
              {cidadesComuns.map((c) => (
                <button key={c.nome} onClick={() => { setLat1(String(c.lat1)); setLon1(String(c.lon1)); setLat2(String(c.lat2)); setLon2(String(c.lon2)) }} className="px-3 py-1 bg-gray-100 rounded-lg text-xs text-gray-600 hover:bg-primary-100 hover:text-primary-700 transition-colors">
                  {c.nome}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Ponto A</p>
              <div className="grid grid-cols-2 gap-3">
                <input type="number" value={lat1} onChange={(e) => setLat1(e.target.value)} placeholder="Latitude (-23.5505)" step="any" className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
                <input type="number" value={lon1} onChange={(e) => setLon1(e.target.value)} placeholder="Longitude (-46.6333)" step="any" className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Ponto B</p>
              <div className="grid grid-cols-2 gap-3">
                <input type="number" value={lat2} onChange={(e) => setLat2(e.target.value)} placeholder="Latitude (-22.9068)" step="any" className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
                <input type="number" value={lon2} onChange={(e) => setLon2(e.target.value)} placeholder="Longitude (-43.1729)" step="any" className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
              </div>
            </div>
          </div>

          {valido && (
            <div className="mt-6 bg-primary-50 border border-primary-200 rounded-xl p-6 text-center">
              <p className="text-sm text-gray-500">Distancia em linha reta</p>
              <p className="text-3xl font-bold text-primary-700">{dist.toFixed(2)} km</p>
              <p className="text-sm text-gray-400 mt-1">{(dist * 1000).toFixed(0)} metros | {(dist * 0.621371).toFixed(2)} milhas</p>
            </div>
          )}
        </div>

        <MultiAd position="middle" className="mt-8" />

        <div className="mt-8 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold text-gray-900">Como funciona o calculo de distancia</h2>
          <p>Nossa calculadora usa a formula de Haversine, que calcula a distancia em linha reta (great-circle distance) entre dois pontos na superficie da Terra, considerando a curvatura do planeta. O resultado e a menor distancia possivel entre os dois pontos, nao a distancia por estrada.</p>
          <p>Para encontrar as coordenadas de um local, voce pode usar o Google Maps (clique com o botao direito e copie as coordenadas) ou nossa ferramenta de <Link href="/coordenadas" className="text-primary-600 hover:underline">conversao de coordenadas</Link>.</p>
        </div>
      </div>
    </>
  )
}
