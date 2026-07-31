import { useCallback, useMemo } from 'react'
import { useTripsContext } from './useTripsContext'
import { createId } from '../lib/id'
import { computeSplits } from '../utils/splits'

export function useTrip(tripId) {
  const { trips, dispatch } = useTripsContext()
  const trip = useMemo(() => trips.find((t) => t.id === tripId) ?? null, [trips, tripId])

  const renameTrip = useCallback(
    (name) => dispatch({ type: 'RENAME_TRIP', tripId, name }),
    [dispatch, tripId],
  )

  const addMember = useCallback(
    (name) => dispatch({ type: 'ADD_MEMBER', tripId, member: { id: createId(), name } }),
    [dispatch, tripId],
  )

  const removeMember = useCallback(
    (memberId) => dispatch({ type: 'REMOVE_MEMBER', tripId, memberId }),
    [dispatch, tripId],
  )

  const addExpense = useCallback(
    (input) => {
      const expense = buildExpense(input)
      dispatch({ type: 'ADD_EXPENSE', tripId, expense })
    },
    [dispatch, tripId],
  )

  const updateExpense = useCallback(
    (expenseId, input) => {
      const expense = buildExpense(input, expenseId)
      dispatch({ type: 'UPDATE_EXPENSE', tripId, expense })
    },
    [dispatch, tripId],
  )

  const deleteExpense = useCallback(
    (expenseId) => dispatch({ type: 'DELETE_EXPENSE', tripId, expenseId }),
    [dispatch, tripId],
  )

  return { trip, renameTrip, addMember, removeMember, addExpense, updateExpense, deleteExpense }
}

function buildExpense(input, existingId) {
  const { description, amount, paidBy, category, date, splitType, participants } = input
  return {
    id: existingId ?? createId(),
    description,
    amount,
    paidBy,
    category,
    date,
    splitType,
    splitInputs: participants,
    splits: computeSplits({ amount, splitType, participants }),
  }
}
