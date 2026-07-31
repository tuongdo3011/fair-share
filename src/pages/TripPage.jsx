import { useMemo, useState, useRef, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Plus } from 'lucide-react'
import { useTrip } from '../hooks/useTrip'
import { MemberManager } from '../components/members/MemberManager'
import { ExpenseForm } from '../components/expenses/ExpenseForm'
import { ExpenseList } from '../components/expenses/ExpenseList'
import { ExpenseFilters } from '../components/expenses/ExpenseFilters'
import { BalanceSummary } from '../components/settle/BalanceSummary'
import { TransactionList } from '../components/settle/TransactionList'
import { CategoryDonutChart } from '../components/charts/CategoryDonutChart'
import { EmptyState } from '../components/EmptyState'
import { computeBalances, settleUp } from '../utils/settleUp'
import { getCategoryTotals, getTripTotal } from '../utils/tripSelectors'
import { formatVND } from '../lib/money'

const TABS = [
  { id: 'expenses', label: 'Chi tiêu' },
  { id: 'settle', label: 'Quyết toán' },
  { id: 'stats', label: 'Thống kê' },
]

export function TripPage() {
  const { tripId } = useParams()
  const { trip, renameTrip, addMember, removeMember, addExpense, updateExpense, deleteExpense } =
    useTrip(tripId)

  const [tab, setTab] = useState('expenses')
  const [showExpenseForm, setShowExpenseForm] = useState(false)
  const [editingExpense, setEditingExpense] = useState(null)
  const [memberFilter, setMemberFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [editRequestId, setEditRequestId] = useState(0)
  const targetRef = useRef(null)

  const balances = useMemo(
    () => (trip ? computeBalances(trip.members, trip.expenses) : {}),
    [trip],
  )
  const transactions = useMemo(() => settleUp(balances), [balances])
  const categoryTotals = useMemo(() => (trip ? getCategoryTotals(trip) : []), [trip])

  const filteredExpenses = useMemo(() => {
    if (!trip) return []
    return trip.expenses.filter((e) => {
      if (categoryFilter && e.category !== categoryFilter) return false
      if (memberFilter) {
        const involved = e.paidBy === memberFilter || e.splits.some((s) => s.memberId === memberFilter)
        if (!involved) return false
      }
      return true
    })
  }, [trip, memberFilter, categoryFilter])

  useEffect(() => {
    if (showExpenseForm) {
      targetRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [editRequestId, showExpenseForm])

  if (!trip) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <EmptyState
          title="Không tìm thấy chuyến đi"
          description="Chuyến đi này có thể đã bị xoá hoặc đường dẫn không đúng."
          action={
            <Link to="/" className="text-sm font-medium text-violet-600 hover:text-violet-700">
              ← Về trang chủ
            </Link>
          }
        />
      </div>
    )
  }

  function handleExpenseSubmit(input) {
    if (editingExpense) {
      updateExpense(editingExpense.id, input)
    } else {
      addExpense(input)
    }
    setShowExpenseForm(false)
    setEditingExpense(null)
  }

  function handleEditExpense(expense) {
    setEditingExpense(expense)
    setShowExpenseForm(true)
    setEditRequestId(id => id + 1)
  }

  function handleDeleteExpense(expenseId) {
    if (window.confirm('Xoá khoản chi này?')) deleteExpense(expenseId)
  }

  function handleRemoveMember(memberId) {
    if (window.confirm('Xoá thành viên này khỏi chuyến đi?')) removeMember(memberId)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link
        to="/"
        className="mb-4 flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700"
      >
        <ArrowLeft className="size-4" /> Danh sách chuyến đi
      </Link>

      <div className="mb-6 flex items-center justify-between">
        <input
          type="text"
          defaultValue={trip.name}
          onBlur={(e) => {
            const value = e.target.value.trim()
            if (value && value !== trip.name) {
              renameTrip(value)
            } else {
              e.target.value = trip.name
            }
          }}
          className="w-full max-w-sm rounded-lg border border-transparent px-1 text-2xl font-semibold text-slate-800 outline-none hover:border-slate-200 focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-100"
        />
        <p className="shrink-0 pl-3 text-lg font-medium text-slate-500">
          {formatVND(getTripTotal(trip))}
        </p>
      </div>

      <div className="mb-6">
        <MemberManager trip={trip} onAddMember={addMember} onRemoveMember={handleRemoveMember} />
      </div>

      <div className="mb-6 flex gap-1 border-b border-slate-200">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium ${tab === t.id
              ? 'border-violet-600 text-violet-700'
              : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'expenses' && (
        <div className="space-y-4">
          {showExpenseForm ? (
            <ExpenseForm
              key={editingExpense?.id ?? 'new'}
              trip={trip}
              expense={editingExpense}
              ref={targetRef}
              onSubmit={handleExpenseSubmit}
              onCancel={() => {
                setShowExpenseForm(false)
                setEditingExpense(null)
              }}
            />
          ) : (
            <button
              type="button"
              onClick={() => setShowExpenseForm(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-violet-600 py-2.5 text-sm font-medium text-white hover:bg-violet-700"
            >
              <Plus className="size-4" /> Thêm khoản chi
            </button>
          )}

          <ExpenseFilters
            trip={trip}
            memberId={memberFilter}
            categoryId={categoryFilter}
            onMemberChange={setMemberFilter}
            onCategoryChange={setCategoryFilter}
          />

          <ExpenseList
            trip={trip}
            expenses={filteredExpenses}
            onEdit={handleEditExpense}
            onDelete={handleDeleteExpense}
          />
        </div>
      )}

      {tab === 'settle' && (
        <div className="space-y-4">
          <BalanceSummary trip={trip} balances={balances} />
          <TransactionList trip={trip} transactions={transactions} />
        </div>
      )}

      {tab === 'stats' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          {trip.expenses.length === 0 ? (
            <EmptyState title="Chưa có dữ liệu" description="Thêm khoản chi để xem thống kê." />
          ) : (
            <CategoryDonutChart categoryTotals={categoryTotals} total={getTripTotal(trip)} />
          )}
        </div>
      )}
    </div>
  )
}
