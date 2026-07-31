import { describe, it, expect } from 'vitest'
import { buildDefaultValues, toExpenseInput } from './expenseFormDefaults'

const trip = {
  members: [
    { id: 'a', name: 'An' },
    { id: 'b', name: 'Bình' },
  ],
  expenses: [],
}

describe('buildDefaultValues', () => {
  it('mặc định tick chọn tất cả thành viên khi thêm khoản chi mới', () => {
    const values = buildDefaultValues(trip, undefined)
    expect(values.splitType).toBe('equal')
    expect(values.splits.a.checked).toBe(true)
    expect(values.splits.b.checked).toBe(true)
  })

  it('chỉ tick chọn những người có trong splitInputs khi sửa khoản chi', () => {
    const expense = {
      description: 'Ăn trưa',
      amount: 60000,
      paidBy: 'a',
      category: 'an-uong',
      date: '2026-07-30',
      splitType: 'exact',
      splitInputs: [{ memberId: 'a', amount: 60000 }],
    }
    const values = buildDefaultValues(trip, expense)
    expect(values.splits.a.checked).toBe(true)
    expect(values.splits.a.amount).toBe('60000')
    expect(values.splits.b.checked).toBe(false)
  })
})

describe('toExpenseInput', () => {
  it('chỉ lấy những người được tick chọn, cắt khoảng trắng ở tên khoản chi', () => {
    const result = toExpenseInput({
      description: '  Ăn trưa  ',
      amount: 100000,
      paidBy: 'a',
      category: 'an-uong',
      date: '2026-07-30',
      splitType: 'equal',
      splits: {
        a: { checked: true },
        b: { checked: false },
      },
    })
    expect(result.description).toBe('Ăn trưa')
    expect(result.participants).toEqual([{ memberId: 'a' }])
  })

  it('chuyển số tiền chia dạng chuỗi sang số với kiểu chia theo số tiền cụ thể', () => {
    const result = toExpenseInput({
      description: 'Cà phê',
      amount: 90000,
      paidBy: 'a',
      category: 'an-uong',
      date: '2026-07-30',
      splitType: 'exact',
      splits: {
        a: { checked: true, amount: '60000' },
        b: { checked: true, amount: '30000' },
      },
    })
    expect(result.participants).toEqual([
      { memberId: 'a', amount: 60000 },
      { memberId: 'b', amount: 30000 },
    ])
  })

  it('chuyển tỉ lệ phần trăm dạng chuỗi sang số', () => {
    const result = toExpenseInput({
      description: 'Đồ lưu niệm',
      amount: 500000,
      paidBy: 'a',
      category: 'mua-sam',
      date: '2026-07-30',
      splitType: 'percentage',
      splits: {
        a: { checked: true, percent: '60' },
        b: { checked: true, percent: '40' },
      },
    })
    expect(result.participants).toEqual([
      { memberId: 'a', percent: 60 },
      { memberId: 'b', percent: 40 },
    ])
  })
})
