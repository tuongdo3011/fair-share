import { todayLocalISODate } from '../../lib/date'
import { CATEGORIES } from '../../data/categories'

export function buildDefaultValues(trip, expense) {
  const splits = Object.fromEntries(
    trip.members.map((member) => {
      const entry = expense?.splitInputs?.find((p) => p.memberId === member.id)
      return [
        member.id,
        {
          checked: expense ? Boolean(entry) : true,
          amount: entry?.amount != null ? String(entry.amount) : '',
          percent: entry?.percent != null ? String(entry.percent) : '',
        },
      ]
    }),
  )

  return {
    description: expense?.description ?? '',
    amount: expense?.amount != null ? String(expense.amount) : '',
    paidBy: expense?.paidBy ?? trip.members[0]?.id ?? '',
    category: expense?.category ?? CATEGORIES[0].id,
    date: expense?.date ?? todayLocalISODate(),
    splitType: expense?.splitType ?? 'equal',
    splits,
  }
}

export function toExpenseInput(values) {
  const selected = Object.entries(values.splits).filter(([, v]) => v.checked)

  const participants = selected.map(([memberId, v]) => {
    if (values.splitType === 'exact') return { memberId, amount: Number(v.amount) || 0 }
    if (values.splitType === 'percentage') return { memberId, percent: Number(v.percent) || 0 }
    return { memberId }
  })

  return {
    description: values.description.trim(),
    amount: values.amount,
    paidBy: values.paidBy,
    category: values.category,
    date: values.date,
    splitType: values.splitType,
    participants,
  }
}
