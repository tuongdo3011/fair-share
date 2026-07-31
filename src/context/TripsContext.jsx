import { useEffect, useReducer } from 'react'
import { initialTripsState, tripsReducer } from '../reducers/tripsReducer'
import { readStorage, writeStorage } from '../lib/storage'
import { TripsContext } from './tripsContextObject'

const STORAGE_KEY = 'fair-share:trips'

export function TripsProvider({ children }) {
  const [trips, dispatch] = useReducer(
    tripsReducer,
    initialTripsState,
    (initial) => readStorage(STORAGE_KEY, initial),
  )

  useEffect(() => {
    writeStorage(STORAGE_KEY, trips)
  }, [trips])

  useEffect(() => {
    function handleStorageEvent(e) {
      if (e.key === STORAGE_KEY && e.newValue) {
        dispatch({ type: 'SET_TRIPS', trips: JSON.parse(e.newValue) })
      }
    }
    window.addEventListener('storage', handleStorageEvent)
    return () => window.removeEventListener('storage', handleStorageEvent)
  }, [])

  return <TripsContext value={{ trips, dispatch }}>{children}</TripsContext>
}
