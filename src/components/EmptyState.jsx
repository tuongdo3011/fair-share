export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-14 text-center">
      {Icon && <Icon className="size-10 text-slate-300" strokeWidth={1.5} />}
      <div className="space-y-1">
        <p className="font-medium text-slate-700">{title}</p>
        {description && <p className="text-sm text-slate-400">{description}</p>}
      </div>
      {action}
    </div>
  )
}
