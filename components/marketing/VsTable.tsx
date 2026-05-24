'use client'

import { Check, X, Minus } from 'lucide-react'

export interface VsRow {
  feature: string
  detail?: string
  competitor: 'yes' | 'partial' | 'no'
  buildlish: 'yes' | 'partial' | 'no'
}

export interface VsTableProps {
  competitorName: string
  rows: VsRow[]
}

const Cell = ({ s }: { s: 'yes' | 'partial' | 'no' }) => {
  if (s === 'yes') {
    return (
      <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
        <Check size={15} strokeWidth={3} />
      </div>
    )
  }
  if (s === 'partial') {
    return (
      <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-50 text-amber-700 ring-1 ring-amber-200">
        <Minus size={15} strokeWidth={3} />
      </div>
    )
  }
  return (
    <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-zinc-100 text-zinc-400 ring-1 ring-zinc-200">
      <X size={15} strokeWidth={3} />
    </div>
  )
}

export function VsTable({ competitorName, rows }: VsTableProps) {
  return (
    <div className="card-soft overflow-hidden">
      <div className="hidden sm:grid grid-cols-[1fr_160px_160px] gap-2 px-6 py-4 border-b border-zinc-200/80 text-[11px] uppercase tracking-[0.12em] text-zinc-500 font-semibold bg-zinc-50/60">
        <div>Feature</div>
        <div className="text-center">{competitorName}</div>
        <div className="text-center text-violet-700">Buildlish</div>
      </div>
      {rows.map((r, i) => (
        <div
          key={r.feature}
          className={[
            'grid grid-cols-[1fr_60px_60px] sm:grid-cols-[1fr_160px_160px]',
            'gap-2 px-4 sm:px-6 py-4 items-center',
            i < rows.length - 1 ? 'border-b border-zinc-100' : '',
          ].join(' ')}
        >
          <div>
            <div className="text-[14px] text-zinc-900">{r.feature}</div>
            {r.detail && (
              <div className="text-[12.5px] text-zinc-500 mt-0.5 leading-relaxed">{r.detail}</div>
            )}
          </div>
          <div className="flex justify-center">
            <Cell s={r.competitor} />
          </div>
          <div className="flex justify-center">
            <Cell s={r.buildlish} />
          </div>
        </div>
      ))}
    </div>
  )
}
