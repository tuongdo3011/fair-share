import { useContext } from 'react'
import { TripsContext } from '../context/tripsContextObject'

export function useTripsContext() {
  const context = useContext(TripsContext)
  if (!context) throw new Error('useTripsContext must be used within a TripsProvider')
  return context
}
