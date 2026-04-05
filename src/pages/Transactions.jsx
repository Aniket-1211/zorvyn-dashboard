import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import TransactionFormCard from '../components/TransactionFormCard.jsx'
import { removeTransaction } from '../redux/appSlice.js'
import { selectRole, selectTransactions } from '../redux/selectors.js'

const formatCurrency = (value) => `Rs. ${value.toLocaleString()}`

function Transactions() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [selectedTransaction, setSelectedTransaction] = useState(null)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [isSortOpen, setIsSortOpen] = useState(false)
  const [typeFilter, setTypeFilter] = useState('all')
  const [sortOption, setSortOption] = useState('latest')
  const dispatch = useDispatch()
  const role = useSelector(selectRole)
  const transactions = useSelector(selectTransactions)
  const isAdmin = role === 'admin'
  const filterOptions = [
    { label: 'All', value: 'all' },
    { label: 'Income', value: 'income' },
    { label: 'Expense', value: 'expense' },
  ]
  const sortOptions = [
    { label: 'Latest', value: 'latest' },
    { label: 'Oldest', value: 'oldest' },
    { label: 'Amount High to Low', value: 'amount-high-low' },
    { label: 'Amount Low to High', value: 'amount-low-high' },
  ]
  let displayedTransactions = [...transactions]

  displayedTransactions = displayedTransactions.filter((transaction) => {
    if (typeFilter === 'all') return true
    return transaction.type === typeFilter
  })

  displayedTransactions.sort((firstTransaction, secondTransaction) => {
    if (sortOption === 'latest') {
      const dateDifference = new Date(secondTransaction.date) - new Date(firstTransaction.date)

      if (dateDifference !== 0) {
        return dateDifference
      }

      return Number(secondTransaction.id) - Number(firstTransaction.id)
    }

    if (sortOption === 'oldest') {
      const dateDifference = new Date(firstTransaction.date) - new Date(secondTransaction.date)

      if (dateDifference !== 0) {
        return dateDifference
      }

      return Number(firstTransaction.id) - Number(secondTransaction.id)
    }

    if (sortOption === 'amount-high-low') {
      return secondTransaction.amount - firstTransaction.amount
    }

    if (sortOption === 'amount-low-high') {
      return firstTransaction.amount - secondTransaction.amount
    }

    return 0
  })

  const handleEdit = (transaction) => {
    setSelectedTransaction(transaction)
  }

  const handleAddTransaction = () => {
    setIsAddModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsAddModalOpen(false)
    setSelectedTransaction(null)
  }

  const handleDelete = (transactionId) => {
    dispatch(removeTransaction(transactionId))
    toast('Transaction deleted', {
      icon: <span style={{ color: '#DC2626', fontWeight: 700 }}>✓</span>,
      style: {
        background: '#FEE2E2',
        color: '#991B1B',
      },
      progressStyle: {
        background: '#DC2626',
        backgroundImage: 'none',
      },
    })
  }

  const handleFilterChange = (value) => {
    setTypeFilter(value)
    setIsFilterOpen(false)
  }

  const handleSortChange = (value) => {
    setSortOption(value)
    setIsSortOpen(false)
  }

  return (
    <main className="px-4 py-8 sm:px-6">
      <section className="mx-auto max-w-6xl">
        <h1 className="mb-6 text-center text-3xl font-semibold text-[#648DB3]">
          Recent Transactions
        </h1>
        <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
          {isAdmin ? (
            <button
              type="button"
              className="rounded-lg bg-[#648DB3] px-4 py-2 text-sm font-medium text-white"
              onClick={handleAddTransaction}
            >
              Add a Transaction
            </button>
          ) : null}
          <div className="relative">
            <button
              type="button"
              className="rounded-lg bg-[#648DB3] px-4 py-2 text-sm font-medium text-white shadow-sm"
              onClick={() => setIsFilterOpen((currentValue) => !currentValue)}
            >
              Filter
            </button>
            {isFilterOpen ? (
              <div className="absolute left-0 top-full z-10 mt-2 min-w-40 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
                <div className="space-y-3">
                  {filterOptions.map((option, index) => (
                    <div key={option.value} className="flex items-center justify-between gap-3">
                      <label className="flex items-center gap-2 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-slate-300 text-emerald-600 accent-emerald-600"
                          checked={typeFilter === option.value}
                          onChange={() => handleFilterChange(option.value)}
                        />
                        <span>{option.label}</span>
                      </label>
                      {index === 0 ? (
                        <button
                          type="button"
                          className="rounded-md bg-rose-500 px-2 py-0.5 text-xs font-semibold text-white transition hover:bg-rose-600"
                          onClick={() => setIsFilterOpen(false)}
                        >
                          Close
                        </button>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          <div className="relative">
            <button
              type="button"
              className="rounded-lg bg-[#648DB3] px-4 py-2 text-sm font-medium text-white shadow-sm"
              onClick={() => setIsSortOpen((currentValue) => !currentValue)}
            >
              Sort
            </button>
            {isSortOpen ? (
              <div className="absolute left-0 top-full z-10 mt-2 min-w-52 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
                <div className="space-y-3">
                  {sortOptions.map((option, index) => (
                    <div key={option.value} className="flex items-center justify-between gap-3">
                      <label className="flex items-center gap-2 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-slate-300 text-emerald-600 accent-emerald-600"
                          checked={sortOption === option.value}
                          onChange={() => handleSortChange(option.value)}
                        />
                        <span>{option.label}</span>
                      </label>
                      {index === 0 ? (
                        <button
                          type="button"
                          className="rounded-md bg-rose-500 px-2 py-0.5 text-xs font-semibold text-white transition hover:bg-rose-600"
                          onClick={() => setIsSortOpen(false)}
                        >
                          Close
                        </button>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div
            className={`transactions-table-head hidden bg-slate-100 px-6 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-slate-600 min-[38.4375rem]:grid min-[38.4375rem]:gap-4 ${
              isAdmin
                ? 'min-[38.4375rem]:hidden min-[47.5rem]:grid min-[47.5rem]:grid-cols-[0.8fr_1.2fr_1.2fr_1fr_1fr_1.2fr] min-[47.5rem]:gap-4'
                : 'min-[38.4375rem]:grid-cols-[0.8fr_1.2fr_1.2fr_1fr_1fr]'
            }`}
          >
            <p>ID</p>
            <p>Date</p>
            <p>Category</p>
            <p>Type</p>
            <p className="pr-3 text-right">Amount</p>
            {isAdmin ? <p className="text-center">Actions</p> : null}
          </div>

          {displayedTransactions.length > 0 ? (
            displayedTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className={`grid gap-4 border-t border-slate-200 px-6 py-5 text-sm text-slate-700 ${
                  isAdmin
                    ? 'grid-cols-2 min-[47.5rem]:grid-cols-[0.8fr_1.2fr_1.2fr_1fr_1fr_1.2fr]'
                    : 'grid-cols-2 min-[38.4375rem]:grid-cols-[0.8fr_1.2fr_1.2fr_1fr_1fr]'
                }`}
              >
                <div>
                  <p
                    className={`mb-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-500 ${
                      isAdmin ? 'min-[47.5rem]:hidden' : 'min-[38.4375rem]:hidden'
                    }`}
                  >
                    ID
                  </p>
                  <p className="font-medium text-slate-900">{transaction.id}</p>
                </div>
                <div>
                  <p
                    className={`mb-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-500 ${
                      isAdmin ? 'min-[47.5rem]:hidden' : 'min-[38.4375rem]:hidden'
                    }`}
                  >
                    Date
                  </p>
                  <p>{transaction.date}</p>
                </div>
                <div>
                  <p
                    className={`mb-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-500 ${
                      isAdmin ? 'min-[47.5rem]:hidden' : 'min-[38.4375rem]:hidden'
                    }`}
                  >
                    Category
                  </p>
                  <p>{transaction.category}</p>
                </div>
                <div>
                  <p
                    className={`mb-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-500 ${
                      isAdmin ? 'min-[47.5rem]:hidden' : 'min-[38.4375rem]:hidden'
                    }`}
                  >
                    Type
                  </p>
                  <p className="self-center text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                    {transaction.type}
                  </p>
                </div>
                <div
                  className={
                    isAdmin
                      ? 'min-[47.5rem]:col-span-1'
                      : 'col-span-2 min-[38.4375rem]:col-span-1'
                  }
                >
                  <p
                    className={`mb-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-slate-500 ${
                      isAdmin ? 'min-[47.5rem]:hidden' : 'min-[38.4375rem]:hidden'
                    }`}
                  >
                    Amount
                  </p>
                  <p
                    className={`font-semibold ${
                      isAdmin
                        ? 'min-[47.5rem]:pr-3 min-[47.5rem]:text-right'
                        : 'min-[38.4375rem]:pr-3 min-[38.4375rem]:text-right'
                    } ${
                      transaction.type === 'income' ? 'text-emerald-600' : 'text-rose-500'
                    }`}
                  >
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </p>
                </div>
                {isAdmin ? (
                  <div className="flex items-center justify-start gap-2 min-[47.5rem]:col-span-1 min-[47.5rem]:justify-center">
                    <button
                      type="button"
                      className="rounded-lg bg-[#697565] px-3 py-2 text-xs font-medium text-white"
                      onClick={() => handleEdit(transaction)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="rounded-lg bg-rose-500 px-3 py-2 text-xs font-medium text-white"
                      onClick={() => handleDelete(transaction.id)}
                    >
                      Delete
                    </button>
                  </div>
                ) : null}
              </div>
            ))
          ) : (
            <div className="border-t border-slate-200 px-6 py-12 text-center">
              <p className="text-base font-medium text-slate-900">No transactions found</p>
              <p className="mt-2 text-sm text-slate-500">
                No {typeFilter} transactions match the current filter.
              </p>
            </div>
          )}
        </div>

        {selectedTransaction || isAddModalOpen ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-4">
            <div className="w-full max-w-2xl">
              <TransactionFormCard
                transaction={selectedTransaction}
                onClose={handleCloseModal}
              />
            </div>
          </div>
        ) : null}
      </section>
    </main>
  )
}

export default Transactions
