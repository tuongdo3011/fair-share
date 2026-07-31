import { Receipt } from 'lucide-react'
import { ExpenseItem } from './ExpenseItem'
import { EmptyState } from '../EmptyState'

export function ExpenseList({ trip, expenses, onEdit, onDelete }) {
  if (expenses.length === 0) {
    return (
      <EmptyState
        icon={Receipt}
        title="Không có khoản chi nào"
        description="Thử bỏ bớt bộ lọc, hoặc thêm khoản chi đầu tiên cho chuyến đi này."
      />
    )
  }

  return (
    <ul className="space-y-2">
      {expenses.map((expense) => (
        <ExpenseItem
          key={expense.id}
          trip={trip}
          expense={expense}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
