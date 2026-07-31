import { computeSplits } from '../utils/splits'

const AN = 'demo-an'
const BINH = 'demo-binh'
const CHI = 'demo-chi'
const DUNG = 'demo-dung'

function expense({ id, description, amount, paidBy, category, date, splitType, participants }) {
  return {
    id,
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

export function createSeedTrip() {
  return {
    id: 'demo-trip-da-lat',
    name: 'Đà Lạt 4N3Đ',
    createdAt: '2026-07-10T00:00:00.000Z',
    members: [
      { id: AN, name: 'An' },
      { id: BINH, name: 'Bình' },
      { id: CHI, name: 'Chi' },
      { id: DUNG, name: 'Dũng' },
    ],
    expenses: [
      expense({
        id: 'demo-exp-1',
        description: 'Villa 2 đêm',
        amount: 4800000,
        paidBy: AN,
        category: 'luu-tru',
        date: '2026-07-10',
        splitType: 'equal',
        participants: [{ memberId: AN }, { memberId: BINH }, { memberId: CHI }, { memberId: DUNG }],
      }),
      expense({
        id: 'demo-exp-2',
        description: 'Xăng xe + gửi xe',
        amount: 600000,
        paidBy: BINH,
        category: 'di-chuyen',
        date: '2026-07-10',
        splitType: 'equal',
        participants: [{ memberId: AN }, { memberId: BINH }, { memberId: CHI }, { memberId: DUNG }],
      }),
      expense({
        id: 'demo-exp-3',
        description: 'Lẩu bò tối đầu tiên',
        amount: 960000,
        paidBy: CHI,
        category: 'an-uong',
        date: '2026-07-10',
        splitType: 'equal',
        participants: [{ memberId: AN }, { memberId: BINH }, { memberId: CHI }, { memberId: DUNG }],
      }),
      expense({
        id: 'demo-exp-4',
        description: 'Vé tham quan Thung lũng Tình yêu',
        amount: 400000,
        paidBy: AN,
        category: 've-choi',
        date: '2026-07-11',
        splitType: 'equal',
        participants: [{ memberId: AN }, { memberId: BINH }, { memberId: CHI }, { memberId: DUNG }],
      }),
      expense({
        id: 'demo-exp-5',
        description: 'Cà phê sáng (Dũng uống trà, không tính)',
        amount: 180000,
        paidBy: DUNG,
        category: 'an-uong',
        date: '2026-07-11',
        splitType: 'exact',
        participants: [
          { memberId: AN, amount: 60000 },
          { memberId: BINH, amount: 60000 },
          { memberId: CHI, amount: 60000 },
        ],
      }),
      expense({
        id: 'demo-exp-6',
        description: 'Đồ lưu niệm chợ đêm',
        amount: 500000,
        paidBy: CHI,
        category: 'mua-sam',
        date: '2026-07-12',
        splitType: 'percentage',
        participants: [
          { memberId: AN, percent: 20 },
          { memberId: BINH, percent: 20 },
          { memberId: CHI, percent: 40 },
          { memberId: DUNG, percent: 20 },
        ],
      }),
    ],
  }
}
