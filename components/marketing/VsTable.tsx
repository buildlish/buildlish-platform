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
      <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-500/15 text-emerald-400">
        <Check size={15} strokeWidth={3} />
      </div>
    )
  }
  if (s === 'partial') {
    return (
      <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-500/15 text-amber-400">
        <Minus size={15} strokeWidth={3} />
      </div>
    )
  }
  return (
    <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/[0.04] text-gray-600">
      <X size={15} strokeWidth={3} />
    </div>
  )
}

export function VsTable({ competitorName, rows }: VsTableProps) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden">
      <div className="hidden sm:grid grid-cols-[1fr_160px_160px] gap-2 px-6 py-4 border-b border-white/[0.06] text-[12px] uppercase tracking-wider text-gray-500 font-medium">
        <div>Feature</div>
        <div className="text-center">{competitorName}</div>
        <div className="text-center text-brand-400 font-semibold">Buildlish</div>
      </div>
      {rows.map((r, i) => (
        <div
          key={r.feature}
          className={`grid grid-cols-[1fr_60px_60px] sm:grid-cols-[1fr_160px_160px] gap-2 px-4 sm:px-6 py-4 items-center ${
            i < rows.length - 1 ? 'border-b border-white/[0.04]' : ''
          }`}
        >
          <div>
            <div className="text-[14px] text-gray-200">{r.feature}</div>
            {r.detail && (
              <div className="text-[12px] text-gray-500 mt-0.5 leading-relaxed">{r.detail}</div>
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
