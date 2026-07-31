import { describe, it, expect } from 'vitest'
import { computeBalances, settleUp } from './settleUp'

const members = [{ id: 'an' }, { id: 'binh' }, { id: 'chi' }]

describe('computeBalances', () => {
  it('credits the payer and debits every participant by their owed share', () => {
    const expenses = [
      {
        paidBy: 'an',
        amount: 300000,
        splits: [
          { memberId: 'an', owed: 100000 },
          { memberId: 'binh', owed: 100000 },
          { memberId: 'chi', owed: 100000 },
        ],
      },
    ]
    expect(computeBalances(members, expenses)).toEqual({
      an: 200000,
      binh: -100000,
      chi: -100000,
    })
  })

  it('nets multiple expenses across different payers', () => {
    const expenses = [
      {
        paidBy: 'an',
        amount: 300000,
        splits: [
          { memberId: 'an', owed: 100000 },
          { memberId: 'binh', owed: 100000 },
          { memberId: 'chi', owed: 100000 },
        ],
      },
      {
        paidBy: 'binh',
        amount: 90000,
        splits: [
          { memberId: 'an', owed: 30000 },
          { memberId: 'binh', owed: 30000 },
          { memberId: 'chi', owed: 30000 },
        ],
      },
    ]
    expect(computeBalances(members, expenses)).toEqual({
      an: 170000,
      binh: -40000,
      chi: -130000,
    })
  })
})

describe('settleUp', () => {
  it('returns no transactions when everyone is already even', () => {
    expect(settleUp({ an: 0, binh: 0 })).toEqual([])
  })

  it('settles a simple two-person debt in one transaction', () => {
    expect(settleUp({ an: 100000, binh: -100000 })).toEqual([
      { from: 'binh', to: 'an', amount: 100000 },
    ])
  })

  it('minimizes transactions for a three-person group (one payer covers everyone)', () => {
    const balances = { an: 200000, binh: -100000, chi: -100000 }
    const transactions = settleUp(balances)
    expect(transactions).toHaveLength(2)
    expect(transactions.every((t) => t.to === 'an')).toBe(true)
    expect(transactions.reduce((sum, t) => sum + t.amount, 0)).toBe(200000)
  })

  it('ignores balances within the rounding tolerance', () => {
    expect(settleUp({ an: 1, binh: -1 })).toEqual([])
  })

  it('never leaves a transaction pointing a member to themselves', () => {
    const balances = { an: 50000, binh: 30000, chi: -80000 }
    const transactions = settleUp(balances)
    for (const t of transactions) {
      expect(t.from).not.toBe(t.to)
    }
    expect(transactions.reduce((sum, t) => sum + t.amount, 0)).toBe(80000)
  })
})
