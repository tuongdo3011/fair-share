import { Pencil, Trash2 } from 'lucide-react'
import { getCategory } from '../../data/categories'
import { getMemberName } from '../../utils/tripSelectors'
import { formatVND } from '../../lib/money'
import { formatDateVN } from '../../lib/date'

const SPLIT_TYPE_LABELS = {
  equal: 'Chia đều',
  exact: 'Chia theo số tiền',
  percentage: 'Chia theo tỉ lệ',
}

export function ExpenseItem({ trip, expense, onEdit, onDelete }) {
  const category = getCategory(expense.category)

  return (
    <li className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span
            className="size-2 shrink-0 rounded-full"
            style={{ backgroundColor: category.color }}
          />
          <p className="truncate font-medium text-slate-800">{expense.description}</p>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          {getMemberName(trip, expense.paidBy)} đã trả · {category.label} ·{' '}
          {formatDateVN(expense.date)}
        </p>
        <p className="mt-0.5 text-xs text-slate-400">
          {SPLIT_TYPE_LABELS[expense.splitType]} cho {expense.splits.length} người
        </p>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-2">
        <p className="font-semibold text-slate-800">{formatVND(expense.amount)}</p>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => onEdit(expense)}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            aria-label="Sửa khoản chi"
          >
            <Pencil className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(expense.id)}
            className="rounded-full p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500"
            aria-label="Xoá khoản chi"
          >
            <Trash2 className="size-4" />
          </button>
        </div>
      </div>
    </li>
  )
}
