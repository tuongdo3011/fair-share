import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Sparkles, Luggage } from 'lucide-react'
import { useTrips } from '../hooks/useTrips'
import { createSeedTrip } from '../data/seedTrip'
import { CreateTripForm } from '../components/trips/CreateTripForm'
import { TripCard } from '../components/trips/TripCard'
import { EmptyState } from '../components/EmptyState'

export function HomePage() {
  const { trips, createTrip, importDemoTrip, deleteTrip } = useTrips()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const navigate = useNavigate()

  function handleCreate(name, memberNames) {
    const tripId = createTrip(name, memberNames)
    setShowCreateForm(false)
    navigate(`/trip/${tripId}`)
  }

  function handleDelete(tripId) {
    if (window.confirm('Xoá chuyến đi này? Toàn bộ chi tiêu sẽ mất, không thể hoàn tác.')) {
      deleteTrip(tripId)
    }
  }

  function handleDemo() {
    const seed = createSeedTrip()
    importDemoTrip(seed)
    navigate(`/trip/${seed.id}`)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <header className="mb-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Ai nợ ai?</h1>
          <p className="mt-1 text-sm text-slate-500">
            Chia tiền nhóm & sổ chi tiêu chuyến đi — tính hộ bạn ai chuyển cho ai bao nhiêu.
          </p>
        </div>
        <button
          type="button"
          onClick={handleDemo}
          className="flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 text-sm font-medium text-violet-700 hover:bg-violet-100"
        >
          <Sparkles className="size-4" /> Xem dữ liệu demo
        </button>
      </header>

      {showCreateForm ? (
        <div className="mb-6">
          <CreateTripForm onCreate={handleCreate} onCancel={() => setShowCreateForm(false)} />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShowCreateForm(true)}
          className="mb-6 flex w-full items-center justify-center gap-1.5 rounded-lg bg-violet-600 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
        >
          <Plus className="size-4" /> Tạo chuyến đi mới
        </button>
      )}

      {trips.length === 0 ? (
        <EmptyState
          icon={Luggage}
          title="Chưa có chuyến đi nào"
          description="Tạo một chuyến đi hoặc bấm 'Xem dữ liệu demo' để xem app hoạt động ra sao."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  )
}
