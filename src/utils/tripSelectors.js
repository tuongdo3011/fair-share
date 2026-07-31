export function getTripTotal(trip) {
  return trip.expenses.reduce((sum, e) => sum + e.amount, 0)
}

export function getMemberName(trip, memberId) {
  return trip.members.find((m) => m.id === memberId)?.name ?? 'Đã xoá'
}

export function getCategoryTotals(trip) {
  const totals = new Map()
  for (const expense of trip.expenses) {
    totals.set(expense.category, (totals.get(expense.category) ?? 0) + expense.amount)
  }
  return [...totals.entries()]
    .map(([category, total]) => ({ category, total }))
    .sort((a, b) => b.total - a.total)
}
