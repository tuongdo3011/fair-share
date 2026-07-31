import { useCallback } from 'react'
import { useTripsContext } from './useTripsContext'
import { createId } from '../lib/id'

export function useTrips() {
  const { trips, dispatch } = useTripsContext()

  const createTrip = useCallback(
    (name, memberNames) => {
      const trip = {
        id: createId(),
        name,
        createdAt: new Date().toISOString(),
        members: memberNames.map((name) => ({ id: createId(), name })),
        expenses: [],
      }
      dispatch({ type: 'CREATE_TRIP', trip })
      return trip.id
    },
    [dispatch],
  )

  const importDemoTrip = useCallback(
    (trip) => {
      dispatch({ type: 'IMPORT_TRIP', trip })
    },
    [dispatch],
  )

  const deleteTrip = useCallback(
    (tripId) => {
      dispatch({ type: 'DELETE_TRIP', tripId })
    },
    [dispatch],
  )

  return { trips, createTrip, importDemoTrip, deleteTrip }
}
