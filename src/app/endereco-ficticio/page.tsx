'use client'

import { useState } from 'react'
import MultiAd from '@/components/MultiAd'
import Link from 'next/link'

const ruas = ['Rua das Flores','Avenida Brasil','Rua Sao Paulo','Rua XV de Novembro','Avenida Presidente Vargas','Rua Tiradentes','Rua 7 de Setembro','Avenida Rio Branco','Rua Santos Dumont','Rua Marechal Deodoro','Rua Dom Pedro II','Avenida Independencia','Rua Castro Alves','Rua Joao Pessoa','Avenida Atlantica']
const bairros = ['Centro','Jardim America','Vila Nova','Santa Lucia','Boa Vista','Liberdade','Consolacao','Moema','Copacabana','Ipanema','Savassi','Aldeota','Boa Viagem','Batel','Moinhos de Vento']
const cidades = [
  { nome: 'Sao Paulo', uf: 'SP' },{ nome: 'Rio de Janeiro', uf: 'RJ' },{ nome: 'Belo Horizonte', uf: 'MG' },
  { nome: 'Curitiba', uf: 'PR' },{ nome: 'Porto Alegre', uf: 'RS' },{ nome: 'Salvador', uf: 'BA' },
  { nome: 'Brasilia', uf: 'DF' },{ nome: 'Fortaleza', uf: 'CE' },{ nome: 'Recife', uf: 'PE' },
  { nome: 'Manaus', uf: 'AM' },{ nome: 'Goiania', uf: 'GO' },{ nome: 'Florianopolis', uf: 'SC' },
]

function gerarCep(): string {
  const n = Math.floor(Math.random() * 90000000) + 10000000
  const s = String(n)
  return `${s.slice(0,5)}-${s.slice(5)}`
}

function gerarEndereco() {
  const cidade = cidades[Math.floor(Math.random() * cidades.length)]
  return {
    rua: ruas[Math.floor(Math.random() * ruas.length)],
    numero: Math.floor(Math.random() * 2000) + 1,
    bairro: bairros[Math.floor(Math.random() * bairros.length)],
    cidade: cidade.nome,
    uf: cidade.uf,
    cep: gerarCep(),
  }
}

export default function EnderecoFicticioPage() {
  const [enderecos, setEnderecos] = useState(() => Array.from({ length: 3 }, gerarEndereco))
  const [qtd, setQtd] = useState('3')

  function gerar() {
    const n = Math.min(Math.max(parseInt(qtd) || 1, 1), 20)
    setEnderecos(Array.from({ length: n }, gerarEndereco))
  }

  function copiar(end: ReturnType<typeof gerarEndereco>) {
    const texto = `${end.rua}, ${end.numero} - ${end.bairro}, ${end.cidade}/${end.uf} - CEP ${end.cep}`
    navigator.clipboard.writeText(texto)
  }

  return (
    <>
      <section className="bg-gradient-to-r from-primary-600 to-primary-700 text-white py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl font-bold mb-2">Gerador de Endereco Ficticio</h1>
          <p className="text-primary-100">Gere enderecos brasileiros aleatorios para testes e cadastros</p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="flex gap-3 mb-4">
            <div className="flex-1">
              <label className="block text-xs text-gray-500 mb-1">Quantidade (1-20)</label>
              <input type="number" value={qtd} onChange={(e) => setQtd(e.target.value)} min="1" max="20" className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500" />
            </div>
            <button onClick={gerar} className="self-end px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors">Gerar</button>
          </div>

          <div className="space-y-3">
            {enderecos.map((end, i) => (
              <div key={i} className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex justify-between items-start">
                <div>
                  <p className="font-medium text-gray-900">{end.rua}, {end.numero}</p>
                  <p className="text-sm text-gray-600">{end.bairro} - {end.cidade}/{end.uf}</p>
                  <p className="text-sm text-primary-600 font-mono">CEP {end.cep}</p>
                </div>
                <button onClick={() => copiar(end)} className="text-xs text-gray-400 hover:text-primary-600 transition-colors whitespace-nowrap">Copiar</button>
              </div>
            ))}
          </div>
        </div>

        <MultiAd position="middle" className="mt-8" />

        <div className="mt-8 prose prose-gray max-w-none">
          <h2 className="text-xl font-bold text-gray-900">Para que serve um endereco ficticio?</h2>
          <p>Enderecos ficticios sao uteis para testes de software, preenchimento de formularios de desenvolvimento, cadastros em ambientes de homologacao e geracao de dados de exemplo. Os enderecos gerados NAO sao reais: os CEPs sao aleatorios e nao correspondem a locais verdadeiros.</p>
          <p>Nunca use enderecos ficticios para fraude ou cadastros oficiais. Esta ferramenta e destinada exclusivamente a desenvolvedores e profissionais de QA que precisam de dados de teste formatados corretamente.</p>
          <h3 className="text-lg font-semibold text-gray-900">Veja tambem</h3>
          <ul>
            <li><Link href="/cep" className="text-primary-600 hover:underline">Buscar CEP real</Link></li>
            <li><Link href="/endereco" className="text-primary-600 hover:underline">Buscar Endereco real</Link></li>
          </ul>
        </div>
      </div>
    </>
  )
}
