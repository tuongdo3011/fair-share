export const initialTripsState = []

export function tripsReducer(trips, action) {
  switch (action.type) {
    case 'SET_TRIPS':
      return action.trips

    case 'CREATE_TRIP':
      return [action.trip, ...trips]

    case 'IMPORT_TRIP':
      if (trips.some((trip) => trip.id === action.trip.id)) return trips
      return [action.trip, ...trips]

    case 'DELETE_TRIP':
      return trips.filter((trip) => trip.id !== action.tripId)

    case 'RENAME_TRIP':
      return trips.map((trip) =>
        trip.id === action.tripId ? { ...trip, name: action.name } : trip,
      )

    case 'ADD_MEMBER':
      return updateTrip(trips, action.tripId, (trip) => ({
        ...trip,
        members: [...trip.members, action.member],
      }))

    case 'REMOVE_MEMBER':
      return updateTrip(trips, action.tripId, (trip) => ({
        ...trip,
        members: trip.members.filter((m) => m.id !== action.memberId),
      }))

    case 'ADD_EXPENSE':
      return updateTrip(trips, action.tripId, (trip) => ({
        ...trip,
        expenses: [action.expense, ...trip.expenses],
      }))

    case 'UPDATE_EXPENSE':
      return updateTrip(trips, action.tripId, (trip) => ({
        ...trip,
        expenses: trip.expenses.map((e) => (e.id === action.expense.id ? action.expense : e)),
      }))

    case 'DELETE_EXPENSE':
      return updateTrip(trips, action.tripId, (trip) => ({
        ...trip,
        expenses: trip.expenses.filter((e) => e.id !== action.expenseId),
      }))

    default:
      return trips
  }
}

function updateTrip(trips, tripId, updater) {
  return trips.map((trip) => (trip.id === tripId ? updater(trip) : trip))
}
