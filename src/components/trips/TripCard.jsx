import { Link } from 'react-router-dom'
import { Trash2, Users, Receipt } from 'lucide-react'
import { getTripTotal } from '../../utils/tripSelectors'
import { formatVND } from '../../lib/money'

export function TripCard({ trip, onDelete }) {
  return (
    <div className="group relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-violet-300 hover:shadow-md">
      <Link to={`/trip/${trip.id}`} className="block">
        <h3 className="pr-8 font-medium text-slate-800 group-hover:text-violet-700">
          {trip.name}
        </h3>
        <div className="mt-3 flex items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <Users className="size-4" /> {trip.members.length} người
          </span>
          <span className="flex items-center gap-1">
            <Receipt className="size-4" /> {trip.expenses.length} khoản chi
          </span>
        </div>
        <p className="mt-3 text-lg font-semibold text-slate-800">
          {formatVND(getTripTotal(trip))}
        </p>
      </Link>
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault()
          onDelete(trip.id)
        }}
        className="absolute right-4 top-4 rounded-full p-1.5 text-slate-300 opacity-100 hover:bg-red-50 hover:text-red-500 sm:opacity-0 sm:group-hover:opacity-100"
        aria-label={`Xoá chuyến đi ${trip.name}`}
      >
        <Trash2 className="size-4" />
      </button>
    </div>
  )
}
