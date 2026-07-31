import { useState } from 'react'
import { Check, Copy, PartyPopper, ArrowRight } from 'lucide-react'
import { getMemberName } from '../../utils/tripSelectors'
import { formatVND } from '../../lib/money'
import { EmptyState } from '../EmptyState'

export function TransactionList({ trip, transactions }) {
  const [copyState, setCopyState] = useState('idle') // 'idle' | 'copied' | 'error'

  if (transactions.length === 0) {
    return (
      <EmptyState
        icon={PartyPopper}
        title="Mọi người đã cân bằng!"
        description="Không ai nợ ai trong chuyến đi này."
      />
    )
  }

  const summaryText = transactions
    .map(
      (t) =>
        `${getMemberName(trip, t.from)} chuyển ${getMemberName(trip, t.to)} ${formatVND(t.amount)}`,
    )
    .join('\n')

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summaryText)
      setCopyState('copied')
    } catch {
      setCopyState('error')
    } finally {
      setTimeout(() => setCopyState('idle'), 2000)
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-600">
          Cần {transactions.length} lượt chuyển khoản
        </p>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm text-slate-600 hover:bg-slate-50"
        >
          {copyState === 'copied' && <Check className="size-4 text-emerald-600" />}
          {copyState === 'error' && <Copy className="size-4 text-red-500" />}
          {copyState === 'idle' && <Copy className="size-4" />}
          {copyState === 'copied'
            ? 'Đã copy'
            : copyState === 'error'
              ? 'Copy thất bại'
              : 'Copy kết quả'}
        </button>
        <span aria-live="polite" className="sr-only">
          {copyState === 'copied' && 'Đã copy kết quả'}
          {copyState === 'error' && 'Copy thất bại, hãy chọn văn bản thủ công'}
        </span>
      </div>
      <ul className="space-y-2">
        {transactions.map((t) => (
          <li
            key={`${t.from}->${t.to}`}
            className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 text-sm"
          >
            <span className="font-medium text-slate-800">{getMemberName(trip, t.from)}</span>
            <ArrowRight className="size-4 shrink-0 text-slate-400" />
            <span className="font-medium text-slate-800">{getMemberName(trip, t.to)}</span>
            <span className="ml-auto font-semibold text-violet-700">{formatVND(t.amount)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
