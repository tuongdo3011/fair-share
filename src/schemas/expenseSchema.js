import { z } from 'zod'
import { formatVND } from '../lib/money'

const splitEntrySchema = z.object({
  checked: z.boolean(),
  amount: z.string().optional(),
  percent: z.string().optional(),
})

export const expenseFormSchema = z
  .object({
    description: z.string().trim().min(1, 'Nhập tên khoản chi'),
    amount: z.coerce.number().positive('Số tiền phải lớn hơn 0'),
    paidBy: z.string().min(1, 'Chọn người trả'),
    category: z.string().min(1, 'Chọn hạng mục'),
    date: z.string().min(1, 'Chọn ngày'),
    splitType: z.enum(['equal', 'exact', 'percentage']),
    splits: z.record(z.string(), splitEntrySchema),
  })
  .superRefine((data, ctx) => {
    const selected = Object.entries(data.splits).filter(([, v]) => v.checked)

    if (selected.length === 0) {
      ctx.addIssue({
        code: 'custom',
        path: ['splits'],
        message: 'Chọn ít nhất một người tham gia chia khoản này',
      })
      return
    }

    if (data.splitType === 'exact') {
      const sum = selected.reduce((total, [, v]) => total + (Number(v.amount) || 0), 0)
      if (sum !== data.amount) {
        ctx.addIssue({
          code: 'custom',
          path: ['splits'],
          message: `Tổng các phần (${formatVND(sum)}) phải bằng số tiền chi (${formatVND(data.amount)})`,
        })
      }
    }

    if (data.splitType === 'percentage') {
      const sum = selected.reduce((total, [, v]) => total + (Number(v.percent) || 0), 0)
      if (Math.abs(sum - 100) > 0.01) {
        ctx.addIssue({
          code: 'custom',
          path: ['splits'],
          message: `Tổng phần trăm phải bằng 100% (hiện tại ${sum}%)`,
        })
      }
    }
  })
