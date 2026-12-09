'use client'

import { useState } from 'react'
import MultiAd from '@/components/MultiAd'
import Link from 'next/link'

interface ResultCep { cep: string; logradouro: string; bairro: string; localidade: string; uf: string }

const UFS = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO']

export default function EnderecoPage() {
  const [uf, setUf] = useState('SP')
  const [cidade, setCidade] = useState('')
  const [rua, setRua] = useState('')
  const [resultados, setResultados] = useState<ResultCep[]>([])
  const [erro, setErro] = useState('')
  const [loading, setLoading] = useState(false)

  async function buscar() {
    if (!cidade.trim() || !rua.trim()) { setErro('Preencha cidade e rua'); return }
    if (rua.trim().length < 3) { setErro('Nome da rua deve ter pelo menos 3 caracteres'); return }
    setErro('')
    setResultados([])
    setLoading(true)
    try {
      const res = await fetch(`https://viacep.com.br/ws/${uf}/${encodeURIComponent(cidade)}/${encodeURIComponent(rua)}/json/`)
      const data = await res.json()
      if (Array.isArray(data) && data.length > 0) { setResultados(data) }
      else { setErro('Nenhum CEP encontrado para este endereco') }
    } catch { setErro('Erro ao buscar. Tente novamente.') }
    setLoading(false)
  }

  return (
    <>
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-2">Buscar Endereco por Nome da Rua</h1>
          <p className="text-primary-100">Encontre o CEP a partir do endereco</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="space-y-3">
            <div className="grid grid-cols-4 gap-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">UF</label>
                <select value={uf} onChange={(e) => setUf(e.target.value)} className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
                  {UFS.map((u) => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <div className="col-span-3">
                <label className="block text-xs text-gray-500 mb-1">Cidade</label>
                <input type="text" value={cidade} onChange={(e) => setCidade(e.target.value)} placeholder="Sao Paulo" className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Nome da rua</label>
              <input type="text" value={rua} onChange={(e) => setRua(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && buscar()} placeholder="Avenida Paulista" className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
            </div>
            <button onClick={buscar} disabled={loading} className="w-full py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50 transition-colors">
              {loading ? 'Buscando...' : 'Buscar CEP'}
            </button>
          </div>

          {erro && <p className="mt-4 text-red-600 text-sm">{erro}</p>}

          {resultados.length > 0 && (
            <div className="mt-6 space-y-2">
              <p className="text-sm text-gray-500">{resultados.length} resultado(s) encontrado(s)</p>
              {resultados.map((r, i) => (
                <div key={i} className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                  <p className="font-bold text-primary-700">{r.cep}</p>
                  <p className="text-sm text-gray-700">{r.logradouro}, {r.bairro} - {r.localidade}/{r.uf}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <MultiAd position="middle" className="mt-8" />

        <div className="mt-8 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold text-gray-900">Como buscar CEP pelo endereco</h2>
          <p>Se voce sabe o endereco mas nao o CEP, nossa ferramenta encontra para voce. Basta informar o estado (UF), a cidade e pelo menos 3 letras do nome da rua. A busca retorna todos os CEPs correspondentes, util quando uma rua longa tem varios CEPs por trechos.</p>
          <p>A busca funciona com nomes parciais: digitar "Paulista" ja retorna a Avenida Paulista. Os dados vem diretamente da API ViaCEP, mantida atualizada com a base dos Correios.</p>
          <h3 className="text-lg font-semibold text-gray-900">Veja tambem</h3>
          <ul>
            <li><Link href="/cep" className="text-primary-600 hover:underline">Buscar endereco pelo CEP</Link></li>
            <li><Link href="/distancia" className="text-primary-600 hover:underline">Calcular distancia entre cidades</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}
