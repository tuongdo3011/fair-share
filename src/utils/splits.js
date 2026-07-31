// All money values are integer VND (đồng) — no floating point currency math.

export function splitEqual(amount, memberIds) {
  const n = memberIds.length
  if (n === 0) return []
  const base = Math.floor(amount / n)
  const remainder = amount - base * n
  return memberIds.map((memberId, index) => ({
    memberId,
    owed: base + (index < remainder ? 1 : 0),
  }))
}

export function splitByPercentage(amount, entries) {
  if (entries.length === 0) return []
  const raw = entries.map(({ memberId, percent }) => ({
    memberId,
    owed: Math.round((amount * percent) / 100),
  }))
  const diff = amount - sumOwed(raw)
  if (diff !== 0) {
    raw[raw.length - 1] = { ...raw[raw.length - 1], owed: raw[raw.length - 1].owed + diff }
  }
  return raw
}

export function splitExact(entries) {
  return entries.map(({ memberId, amount }) => ({ memberId, owed: amount }))
}

export function sumOwed(owedList) {
  return owedList.reduce((total, { owed }) => total + owed, 0)
}

export function computeSplits({ amount, splitType, participants }) {
  if (splitType === 'equal') {
    return splitEqual(
      amount,
      participants.map((p) => p.memberId),
    )
  }
  if (splitType === 'percentage') {
    return splitByPercentage(amount, participants)
  }
  return splitExact(participants)
}
