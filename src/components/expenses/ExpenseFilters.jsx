import { CATEGORIES } from '../../data/categories'

export function ExpenseFilters({ trip, memberId, categoryId, onMemberChange, onCategoryChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      <select
        value={memberId}
        onChange={(e) => onMemberChange(e.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-600 outline-none focus:border-violet-500"
      >
        <option value="">Tất cả thành viên</option>
        {trip.members.map((m) => (
          <option key={m.id} value={m.id}>
            {m.name}
          </option>
        ))}
      </select>

      <select
        value={categoryId}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-600 outline-none focus:border-violet-500"
      >
        <option value="">Tất cả hạng mục</option>
        {CATEGORIES.map((c) => (
          <option key={c.id} value={c.id}>
            {c.label}
          </option>
        ))}
      </select>
    </div>
  )
}
