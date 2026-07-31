import { describe, it, expect } from 'vitest'
import { splitEqual, splitByPercentage, sumOwed } from './splits'

describe('splitEqual', () => {
  it('divides evenly when amount is a multiple of participant count', () => {
    const result = splitEqual(300000, ['a', 'b', 'c'])
    expect(result).toEqual([
      { memberId: 'a', owed: 100000 },
      { memberId: 'b', owed: 100000 },
      { memberId: 'c', owed: 100000 },
    ])
  })

  it('distributes the remainder đồng to the first participants so the sum matches exactly', () => {
    const result = splitEqual(100000, ['a', 'b', 'c'])
    expect(sumOwed(result)).toBe(100000)
    expect(result[0].owed).toBe(33334)
    expect(result[1].owed).toBe(33333)
    expect(result[2].owed).toBe(33333)
  })

  it('returns an empty list when there are no participants', () => {
    expect(splitEqual(50000, [])).toEqual([])
  })
})

describe('splitByPercentage', () => {
  it('splits proportionally to the given percentages', () => {
    const result = splitByPercentage(200000, [
      { memberId: 'a', percent: 50 },
      { memberId: 'b', percent: 50 },
    ])
    expect(result).toEqual([
      { memberId: 'a', owed: 100000 },
      { memberId: 'b', owed: 100000 },
    ])
  })

  it('fixes rounding drift on the last entry so the total matches the expense amount', () => {
    const result = splitByPercentage(100000, [
      { memberId: 'a', percent: 33.33 },
      { memberId: 'b', percent: 33.33 },
      { memberId: 'c', percent: 33.34 },
    ])
    expect(sumOwed(result)).toBe(100000)
  })
})
