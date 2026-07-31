// Pure logic: turn a list of expenses into "who transfers how much to whom",
// minimizing the number of transactions with a greedy max-debtor/max-creditor match.

/**
 * @param {{id: string}[]} members
 * @param {{paidBy: string, splits: {memberId: string, owed: number}[]}[]} expenses
 * @returns {Record<string, number>} memberId -> net balance (positive = owed money, negative = owes money)
 */
export function computeBalances(members, expenses) {
  const balances = Object.fromEntries(members.map((m) => [m.id, 0]))

  for (const expense of expenses) {
    if (expense.paidBy in balances) {
      balances[expense.paidBy] += expense.amount
    }
    for (const split of expense.splits) {
      if (split.memberId in balances) {
        balances[split.memberId] -= split.owed
      }
    }
  }

  return balances
}

const ROUNDING_TOLERANCE = 1

/**
 * @param {Record<string, number>} balances
 * @returns {{from: string, to: string, amount: number}[]}
 */
export function settleUp(balances) {
  const creditors = []
  const debtors = []

  for (const [memberId, balance] of Object.entries(balances)) {
    if (balance > ROUNDING_TOLERANCE) creditors.push({ memberId, amount: balance })
    else if (balance < -ROUNDING_TOLERANCE) debtors.push({ memberId, amount: -balance })
  }

  creditors.sort((a, b) => b.amount - a.amount)
  debtors.sort((a, b) => b.amount - a.amount)

  const transactions = []
  let i = 0
  let j = 0

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i]
    const creditor = creditors[j]
    const amount = Math.min(debtor.amount, creditor.amount)

    if (amount > ROUNDING_TOLERANCE) {
      transactions.push({ from: debtor.memberId, to: creditor.memberId, amount })
    }

    debtor.amount -= amount
    creditor.amount -= amount

    if (debtor.amount <= ROUNDING_TOLERANCE) i += 1
    if (creditor.amount <= ROUNDING_TOLERANCE) j += 1
  }

  return transactions
}
