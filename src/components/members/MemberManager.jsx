import { useMemo, useState } from 'react'
import { Plus, X } from 'lucide-react'

export function MemberManager({ trip, onAddMember, onRemoveMember }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const usedMemberIds = useMemo(() => {
    const ids = new Set()
    for (const expense of trip.expenses) {
      ids.add(expense.paidBy)
      for (const split of expense.splits) ids.add(split.memberId)
    }
    return ids
  }, [trip.expenses])

  const isLastMember = trip.members.length <= 2

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    const isDuplicate = trip.members.some(
      (m) => m.name.toLowerCase() === trimmed.toLowerCase(),
    )
    if (isDuplicate) {
      setError('Tên này đã tồn tại trong chuyến đi')
      return
    }
    onAddMember(trimmed)
    setName('')
    setError('')
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="mb-3 text-sm font-medium text-slate-600">
        Thành viên ({trip.members.length})
      </p>
      <div className="mb-3 flex flex-wrap gap-2">
        {trip.members.map((member) => {
          const inUse = usedMemberIds.has(member.id)
          const disabled = inUse || isLastMember
          return (
            <span
              key={member.id}
              className="flex items-center gap-1.5 rounded-full bg-slate-100 py-1 pl-3 pr-1.5 text-sm text-slate-700"
            >
              {member.name}
              <button
                type="button"
                onClick={() => onRemoveMember(member.id)}
                disabled={disabled}
                title={
                  inUse
                    ? 'Không thể xoá: đã có trong khoản chi'
                    : isLastMember
                      ? 'Chuyến đi cần tối thiểu 2 thành viên'
                      : 'Xoá thành viên'
                }
                className="rounded-full p-0.5 text-slate-400 hover:bg-slate-200 hover:text-slate-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <X className="size-3.5" />
              </button>
            </span>
          )
        })}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value)
            if (error) setError('')
          }}
          placeholder="Thêm thành viên..."
          className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
        />
        <button
          type="submit"
          className="flex shrink-0 items-center gap-1 rounded-lg bg-slate-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-700"
        >
          <Plus className="size-4" /> Thêm
        </button>
      </form>
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  )
}
