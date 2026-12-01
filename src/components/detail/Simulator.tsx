import { useState } from 'react'
import { ILLUSTRATIVE_ANNUAL_RATE, estimateInstallment } from '../../domain/financing.ts'
import { formatCurrency } from '../../domain/format.ts'
import type { Unit } from '../../domain/types.ts'

const rateLabel = new Intl.NumberFormat('pt-BR', {
  style: 'percent',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
}).format(ILLUSTRATIVE_ANNUAL_RATE)

export function Simulator({ unit }: { unit: Unit }) {
  const [downPercent, setDownPercent] = useState(20)
  const [years, setYears] = useState(30)
  const downPayment = Math.round(unit.price * (downPercent / 100))
  const principal = unit.price - downPayment
  const installment = estimateInstallment(principal, years, ILLUSTRATIVE_ANNUAL_RATE)

  return (
    <section className="simulator" aria-labelledby="simulacao">
      <div className="section-head">
        <h2 id="simulacao">Simulação ilustrativa</h2>
        <p>
          {unit.label} · taxa de {rateLabel} ao ano
        </p>
      </div>
      <label className="field">
        <span className="range-row">
          <span>Entrada</span>
          <span>
            {downPercent}% · {formatCurrency(downPayment)}
          </span>
        </span>
        <input
          type="range"
          min={20}
          max={80}
          step={5}
          value={downPercent}
          onChange={(event) => setDownPercent(Number(event.target.value))}
        />
      </label>
      <label className="field">
        <span className="range-row">
          <span>Prazo</span>
          <span>
            {years} anos · {years * 12} meses
          </span>
        </span>
        <input
          type="range"
          min={5}
          max={35}
          step={1}
          value={years}
          onChange={(event) => setYears(Number(event.target.value))}
        />
      </label>
      <p className="installment">
        <span>
          Parcela mensal
          <small>Tabela PRICE, sobre {formatCurrency(principal)} financiados</small>
        </span>
        <strong>{formatCurrency(installment, 2)}</strong>
      </p>
      <p className="fine-print">
        Cálculo de leitura para o protótipo. Não é proposta, aprovação de crédito nem condição comercial.
      </p>
    </section>
  )
}
