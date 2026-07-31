import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Trash2, X } from 'lucide-react'
import { createTripSchema } from '../../schemas/tripSchema'

export function CreateTripForm({ onCreate, onCancel }) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(createTripSchema),
    defaultValues: { name: '', members: [{ name: '' }, { name: '' }] },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'members' })

  function onSubmit(values) {
    onCreate(
      values.name,
      values.members.map((m) => m.name),
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-medium text-slate-800">Tạo chuyến đi mới</h2>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          aria-label="Đóng"
        >
          <X className="size-4" />
        </button>
      </div>

      <div>
        <label htmlFor="trip-name" className="mb-1 block text-sm font-medium text-slate-600">
          Tên chuyến đi
        </label>
        <input
          id="trip-name"
          type="text"
          placeholder="VD: Đà Lạt 4N3Đ"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          {...register('name')}
        />
        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
      </div>

      <div>
        <p className="mb-1 block text-sm font-medium text-slate-600">Thành viên</p>
        <div className="space-y-2">
          {fields.map((field, index) => (
            <div key={field.id}>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder={`Thành viên ${index + 1}`}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                  {...register(`members.${index}.name`)}
                />
                <button
                  type="button"
                  onClick={() => remove(index)}
                  disabled={fields.length <= 2}
                  className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500 disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400"
                  aria-label="Xoá thành viên"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
              {errors.members?.[index]?.name && (
                <p className="mt-1 text-xs text-red-500">{errors.members[index].name.message}</p>
              )}
            </div>
          ))}
        </div>
        {typeof errors.members?.message === 'string' && (
          <p className="mt-1 text-xs text-red-500">{errors.members.message}</p>
        )}
        {errors.members?.root?.message && (
          <p className="mt-1 text-xs text-red-500">{errors.members.root.message}</p>
        )}
        <button
          type="button"
          onClick={() => append({ name: '' })}
          className="mt-2 flex items-center gap-1 text-sm font-medium text-violet-600 hover:text-violet-700"
        >
          <Plus className="size-4" /> Thêm thành viên
        </button>
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-violet-600 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
      >
        Tạo chuyến đi
      </button>
    </form>
  )
}
