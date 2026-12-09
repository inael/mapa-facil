'use client'

import { useState } from 'react'
import MultiAd from '@/components/MultiAd'
import Link from 'next/link'

export default function FretePage() {
  const [peso, setPeso] = useState('')
  const [distancia, setDistancia] = useState('')
  const [tipo, setTipo] = useState('pac')

  const pesoNum = parseFloat(peso) || 0
  const distNum = parseFloat(distancia) || 0

  const taxas: Record<string, { base: number; porKg: number; porKm: number; nome: string }> = {
    pac: { base: 15, porKg: 1.2, porKm: 0.008, nome: 'PAC (Economico)' },
    sedex: { base: 25, porKg: 2.0, porKm: 0.015, nome: 'SEDEX (Rapido)' },
    transportadora: { base: 40, porKg: 0.8, porKm: 0.005, nome: 'Transportadora' },
    motoboy: { base: 10, porKg: 3.0, porKm: 0.05, nome: 'Motoboy (Local)' },
  }

  const resultados = Object.entries(taxas).map(([key, t]) => {
    const valor = pesoNum > 0 && distNum > 0 ? t.base + (pesoNum * t.porKg) + (distNum * t.porKm) : 0
    return { key, nome: t.nome, valor }
  })

  const selecionado = resultados.find((r) => r.key === tipo)

  return (
    <>
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-2">Calculadora de Frete Estimado</h1>
          <p className="text-primary-100">Estime o valor do frete por peso e distancia</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Peso (kg)</label>
              <input type="number" value={peso} onChange={(e) => setPeso(e.target.value)} placeholder="2.5" step="0.1" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Distancia (km)</label>
              <input type="number" value={distancia} onChange={(e) => setDistancia(e.target.value)} placeholder="500" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Modalidade</label>
              <div className="grid grid-cols-2 gap-2">
                {resultados.map((r) => (
                  <button key={r.key} onClick={() => setTipo(r.key)} className={`p-3 rounded-lg text-sm font-medium text-left transition-colors ${tipo === r.key ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                    <p>{r.nome}</p>
                    {r.valor > 0 && <p className="text-xs mt-1 opacity-80">R$ {r.valor.toFixed(2)}</p>}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {selecionado && selecionado.valor > 0 && (
            <div className="mt-6 bg-primary-50 border border-primary-200 rounded-xl p-6 text-center">
              <p className="text-sm text-gray-500">{selecionado.nome}</p>
              <p className="text-3xl font-bold text-primary-700">R$ {selecionado.valor.toFixed(2)}</p>
              <p className="text-xs text-gray-400 mt-2">Estimativa baseada em peso e distancia. Valores reais podem variar.</p>
            </div>
          )}

          {pesoNum > 0 && distNum > 0 && (
            <div className="mt-4 border-t border-gray-200 pt-4">
              <p className="text-sm text-gray-500 mb-2">Comparativo completo:</p>
              {resultados.map((r) => (
                <div key={r.key} className="flex justify-between py-1 text-sm">
                  <span className="text-gray-600">{r.nome}</span>
                  <span className={`font-medium ${r.key === tipo ? 'text-primary-700' : 'text-gray-700'}`}>R$ {r.valor.toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <MultiAd position="middle" className="mt-8" />

        <div className="mt-8 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold text-gray-900">Como e calculado o frete</h2>
          <p>Nossa estimativa de frete usa uma formula simplificada: taxa base + (peso x custo por kg) + (distancia x custo por km). Cada modalidade (PAC, SEDEX, transportadora, motoboy) tem taxas diferentes. Os valores sao aproximados e servem para planejamento. Para cotacao oficial, use o site dos Correios ou da transportadora.</p>
          <p>O PAC e a opcao mais economica para encomendas que nao tem urgencia. O SEDEX e mais rapido mas mais caro. Transportadoras costumam ser mais baratas para cargas pesadas (acima de 30kg) em longas distancias. Motoboy e ideal para entregas locais e urgentes.</p>
          <h3 className="text-lg font-semibold text-gray-900">Veja tambem</h3>
          <ul>
            <li><Link href="/distancia" className="text-primary-600 hover:underline">Calcular Distancia entre cidades</Link></li>
            <li><Link href="/cep" className="text-primary-600 hover:underline">Buscar CEP</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}
