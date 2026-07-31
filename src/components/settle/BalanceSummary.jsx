import { getMemberName } from '../../utils/tripSelectors'
import { formatVND } from '../../lib/money'

export function BalanceSummary({ trip, balances }) {
  const rows = Object.entries(balances).sort(([, a], [, b]) => b - a)

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="mb-3 text-sm font-medium text-slate-600">Số dư từng người</p>
      <ul className="divide-y divide-slate-100">
        {rows.map(([memberId, balance]) => {
          const isEven = Math.abs(balance) <= 1
          return (
            <li key={memberId} className="flex items-center justify-between py-2 text-sm">
              <span className="text-slate-700">{getMemberName(trip, memberId)}</span>
              <span
                className={
                  isEven
                    ? 'text-slate-400'
                    : balance > 0
                      ? 'font-medium text-emerald-600'
                      : 'font-medium text-red-500'
                }
              >
                {isEven
                  ? 'Đã cân bằng'
                  : balance > 0
                    ? `+${formatVND(balance)}`
                    : `-${formatVND(-balance)}`}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
