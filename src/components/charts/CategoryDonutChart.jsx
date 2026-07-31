import { getCategory } from '../../data/categories'
import { formatVND } from '../../lib/money'

const SIZE = 160
const STROKE = 26
const RADIUS = (SIZE - STROKE) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function withArcs(categoryTotals, total) {
  let cumulativePercent = 0
  return categoryTotals.map(({ category, total: catTotal }) => {
    const percent = total > 0 ? catTotal / total : 0
    const dash = percent * CIRCUMFERENCE
    const offset = -cumulativePercent * CIRCUMFERENCE
    cumulativePercent += percent
    return { category, dash, offset }
  })
}

export function CategoryDonutChart({ categoryTotals, total }) {
  const arcs = withArcs(categoryTotals, total)

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="-rotate-90 shrink-0"
      >
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={STROKE}
        />
        {arcs.map(({ category, dash, offset }) => (
          <circle
            key={category}
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke={getCategory(category).color}
            strokeWidth={STROKE}
            strokeDasharray={`${dash} ${CIRCUMFERENCE - dash}`}
            strokeDashoffset={offset}
          />
        ))}
      </svg>

      <ul className="w-full space-y-2">
        {categoryTotals.map(({ category, total: catTotal }) => {
          const info = getCategory(category)
          const percent = total > 0 ? Math.round((catTotal / total) * 100) : 0
          return (
            <li key={category} className="flex items-center gap-2 text-sm">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: info.color }}
              />
              <span className="text-slate-700">{info.label}</span>
              <span className="ml-auto text-slate-400">{percent}%</span>
              <span className="w-28 shrink-0 text-right font-medium text-slate-800">
                {formatVND(catTotal)}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
