import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { X } from 'lucide-react'
import { expenseFormSchema } from '../../schemas/expenseSchema'
import { CATEGORIES } from '../../data/categories'
import { splitEqual } from '../../utils/splits'
import { formatVND } from '../../lib/money'
import { buildDefaultValues, toExpenseInput } from './expenseFormDefaults'

const SPLIT_TYPE_LABELS = {
  equal: 'Chia đều',
  exact: 'Theo số tiền',
  percentage: 'Theo tỉ lệ %',
}

export function ExpenseForm({ trip, expense, onSubmit, onCancel, ref }) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(expenseFormSchema),
    defaultValues: buildDefaultValues(trip, expense),
  })

  const splitType = watch('splitType')
  const amount = Number(watch('amount')) || 0
  const splits = watch('splits')

  const checkedIds = trip.members.filter((m) => splits[m.id]?.checked).map((m) => m.id)
  const equalPreview =
    splitType === 'equal' ? splitEqual(amount, checkedIds) : []
  const equalPreviewMap = Object.fromEntries(equalPreview.map((s) => [s.memberId, s.owed]))

  function submit(values) {
    onSubmit(toExpenseInput(values))
  }

  const splitsError = errors.splits && !Array.isArray(errors.splits) ? errors.splits.message : null

  return (
    <form
      onSubmit={handleSubmit(submit)}
      noValidate
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      ref={ref}
    >
      <div className="flex items-center justify-between">
        <h2 className="font-medium text-slate-800">
          {expense ? 'Sửa khoản chi' : 'Thêm khoản chi'}
        </h2>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          aria-label="Đóng"
        >
          <X className="size-4" />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1 block text-sm font-medium text-slate-600">Tên khoản chi</label>
          <input
            type="text"
            placeholder="VD: Ăn trưa, vé xe..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            {...register('description')}
          />
          {errors.description && (
            <p className="mt-1 text-xs text-red-500">{errors.description.message}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Số tiền (đ)</label>
          <input
            type="number"
            min="0"
            step="1000"
            placeholder="0"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            {...register('amount')}
          />
          {errors.amount && <p className="mt-1 text-xs text-red-500">{errors.amount.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Ngày</label>
          <input
            type="date"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            {...register('date')}
          />
          {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Người trả</label>
          <select
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            {...register('paidBy')}
          >
            {trip.members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
          {errors.paidBy && <p className="mt-1 text-xs text-red-500">{errors.paidBy.message}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-600">Hạng mục</label>
          <select
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            {...register('category')}
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-600">Cách chia</label>
        <div className="flex gap-2">
          {Object.entries(SPLIT_TYPE_LABELS).map(([value, label]) => (
            <label
              key={value}
              className="flex-1 cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-center text-sm has-[:checked]:border-violet-500 has-[:checked]:bg-violet-50 has-[:checked]:text-violet-700"
            >
              <input type="radio" value={value} className="sr-only" {...register('splitType')} />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-slate-600">Chia cho ai</p>
        <div className="space-y-2">
          {trip.members.map((member) => (
            <div key={member.id} className="flex items-center gap-3">
              <label className="flex flex-1 items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  className="size-4 rounded border-slate-300 text-violet-600 focus:ring-violet-400"
                  {...register(`splits.${member.id}.checked`)}
                />
                {member.name}
              </label>

              {splitType === 'equal' && splits[member.id]?.checked && (
                <span className="text-sm text-slate-400">
                  {formatVND(equalPreviewMap[member.id] ?? 0)}
                </span>
              )}

              {splitType === 'exact' && splits[member.id]?.checked && (
                <input
                  type="number"
                  min="0"
                  step="1000"
                  placeholder="0"
                  className="w-32 rounded-lg border border-slate-300 px-2 py-1 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  {...register(`splits.${member.id}.amount`)}
                />
              )}

              {splitType === 'percentage' && splits[member.id]?.checked && (
                <div className="flex w-24 items-center gap-1">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    placeholder="0"
                    className="w-full rounded-lg border border-slate-300 px-2 py-1 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    {...register(`splits.${member.id}.percent`)}
                  />
                  <span className="text-sm text-slate-400">%</span>
                </div>
              )}
            </div>
          ))}
        </div>
        {splitsError && <p className="mt-2 text-xs text-red-500">{splitsError}</p>}
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-violet-600 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
      >
        {expense ? 'Lưu thay đổi' : 'Thêm khoản chi'}
      </button>
    </form>
  )
}
