'use client'

import { useState } from 'react'
import MultiAd from '@/components/MultiAd'
import Link from 'next/link'

interface Endereco {
  cep: string; logradouro: string; complemento: string; bairro: string; localidade: string; uf: string; erro?: boolean
}

export default function CepPage() {
  const [cep, setCep] = useState('')
  const [resultado, setResultado] = useState<Endereco | null>(null)
  const [erro, setErro] = useState('')
  const [loading, setLoading] = useState(false)

  async function buscar() {
    const limpo = cep.replace(/\D/g, '')
    if (limpo.length !== 8) { setErro('CEP deve ter 8 digitos'); return }
    setErro('')
    setResultado(null)
    setLoading(true)
    try {
      const res = await fetch(`https://viacep.com.br/ws/${limpo}/json/`)
      const data = await res.json()
      if (data.erro) { setErro('CEP nao encontrado') } else { setResultado(data) }
    } catch { setErro('Erro ao buscar CEP. Tente novamente.') }
    setLoading(false)
  }

  return (
    <>
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-2">Buscar CEP Online Gratis</h1>
          <p className="text-primary-100">Digite o CEP e encontre o endereco completo instantaneamente</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="flex gap-3">
            <input type="text" value={cep} onChange={(e) => setCep(e.target.value.replace(/\D/g, '').slice(0, 8))} onKeyDown={(e) => e.key === 'Enter' && buscar()} placeholder="00000-000" maxLength={9} className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-lg tracking-wider" />
            <button onClick={buscar} disabled={loading} className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50 transition-colors">
              {loading ? 'Buscando...' : 'Buscar'}
            </button>
          </div>

          {erro && <p className="mt-4 text-red-600 text-sm">{erro}</p>}

          {resultado && (
            <div className="mt-6 bg-primary-50 border border-primary-200 rounded-xl p-6">
              <div className="grid grid-cols-1 gap-3">
                <div><span className="text-xs text-gray-500">CEP</span><p className="font-bold text-gray-900">{resultado.cep}</p></div>
                <div><span className="text-xs text-gray-500">Logradouro</span><p className="font-bold text-gray-900">{resultado.logradouro || '-'}</p></div>
                {resultado.complemento && <div><span className="text-xs text-gray-500">Complemento</span><p className="text-gray-700">{resultado.complemento}</p></div>}
                <div className="grid grid-cols-3 gap-3">
                  <div><span className="text-xs text-gray-500">Bairro</span><p className="font-bold text-gray-900">{resultado.bairro || '-'}</p></div>
                  <div><span className="text-xs text-gray-500">Cidade</span><p className="font-bold text-gray-900">{resultado.localidade}</p></div>
                  <div><span className="text-xs text-gray-500">UF</span><p className="font-bold text-gray-900">{resultado.uf}</p></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <MultiAd position="middle" className="mt-8" />

        <div className="mt-8 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold text-gray-900">O que e CEP e como funciona</h2>
          <p>O CEP (Codigo de Enderecamento Postal) e um sistema de codigos postais utilizado no Brasil pelos Correios. Cada CEP tem 8 digitos e identifica de forma unica uma rua, bairro ou localidade. O primeiro digito indica a regiao (0=SP capital, 1=SP interior, 2=RJ/ES, 3=MG, etc.).</p>
          <p>Nossa ferramenta consulta a API ViaCEP, que mantem os dados atualizados dos Correios. A busca e instantanea e nao exige cadastro. Use para verificar enderecos, preencher formularios ou conferir a localizacao de um CEP.</p>
          <h3 className="text-lg font-semibold text-gray-900">Veja tambem</h3>
          <ul>
            <li><Link href="/endereco" className="text-primary-600 hover:underline">Buscar Endereco por nome da rua</Link></li>
            <li><Link href="/frete" className="text-primary-600 hover:underline">Estimar Frete</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}
