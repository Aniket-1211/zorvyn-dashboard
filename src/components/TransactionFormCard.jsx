import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import {
  getDefaultCategoryByType,
  getValidCategoryByType,
  transactionCategories,
} from '../constants/categories.js'
import { addTransaction, updateTransaction } from '../redux/appSlice.js'

function TransactionFormCard({ transaction, onClose }) {
  const dispatch = useDispatch()
  const initialType = transaction?.type ?? 'expense'
  const categoryMenuRef = useRef(null)
  const typeMenuRef = useRef(null)
  const [formData, setFormData] = useState({
    date: transaction?.date ?? '',
    amount: transaction?.amount ?? '',
    category:
      transaction?.category ?? getDefaultCategoryByType(initialType),
    type: initialType,
  })
  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false)
  const [isTypeMenuOpen, setIsTypeMenuOpen] = useState(false)

  const heading = transaction ? 'Edit Transaction' : 'Add a Transaction'
  const buttonLabel = transaction ? 'Update Transaction' : 'Add Transaction'

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formData.date || !formData.category || !formData.type) {
      toast.error('Please fill all required fields')
      return
    }

    if (!formData.amount || Number(formData.amount) <= 0) {
      toast.error('Amount must be greater than 0')
      return
    }

    if (!transaction) {
      dispatch(
        addTransaction({
          id: Date.now().toString(),
          ...formData,
        })
      )
      toast.success('Transaction added successfully')
      onClose?.()
      return
    }

    dispatch(
      updateTransaction({
        ...transaction,
        ...formData,
      })
    )
    toast.success('Transaction updated successfully')
    onClose?.()
  }

  const handleChange = (event) => {
    const { name, value } = event.target

    if (name === 'type') {
      setFormData((current) => ({
        ...current,
        type: value,
        category: getValidCategoryByType(value, current.category),
      }))
      return
    }

    setFormData((current) => ({
      ...current,
      [name]: name === 'amount' ? Number(value) || '' : value,
    }))
  }

  const categoryOptions = transactionCategories[formData.type] ?? []

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!categoryMenuRef.current?.contains(event.target)) {
        setIsCategoryMenuOpen(false)
      }

      if (!typeMenuRef.current?.contains(event.target)) {
        setIsTypeMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
    }
  }, [])

  return (
    <section className="transaction-form-card mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <h1 className="flex-1 text-center text-2xl font-semibold text-slate-900">{heading}</h1>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-rose-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-rose-600"
          >
            Close
          </button>
        ) : null}
      </div>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="date">
            Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            value={formData.date}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="amount">
            Amount
          </label>
          <input
            id="amount"
            name="amount"
            type="number"
            min="1"
            required
            value={formData.amount}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-400"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="type">
            Type
          </label>
          <div className="relative" ref={typeMenuRef}>
            <button
              id="type"
              type="button"
              onClick={() => setIsTypeMenuOpen((current) => !current)}
              className="bg-white flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-left text-slate-900 outline-none transition focus:border-slate-400"
            >
              <span className="capitalize">{formData.type}</span>
              <span className="text-sm text-slate-500">{isTypeMenuOpen ? '^' : 'v'}</span>
            </button>
            {isTypeMenuOpen ? (
              <div className="absolute left-0 right-0 top-full z-20 mt-2 overflow-y-auto rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
                {['expense', 'income'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      handleChange({
                        target: {
                          name: 'type',
                          value: type,
                        },
                      })
                      setIsTypeMenuOpen(false)
                    }}
                    className={`transaction-option block w-full px-4 py-2 text-left text-sm capitalize transition-colors hover:bg-[#E8F3E2] hover:text-[#3D6B2F] ${
                      formData.type === type ? 'bg-[#EEF7E8] text-[#2F5A24]' : 'text-slate-700'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700" htmlFor="category">
            Category
          </label>
          <div className="relative" ref={categoryMenuRef}>
            <button
              id="category"
              type="button"
              onClick={() => setIsCategoryMenuOpen((current) => !current)}
              className="bg-white flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-left text-slate-900 outline-none transition focus:border-slate-400"
            >
              <span>{formData.category}</span>
              <span className="text-sm text-slate-500">{isCategoryMenuOpen ? '^' : 'v'}</span>
            </button>
            {isCategoryMenuOpen ? (
              <div className="absolute left-0 right-0 top-full z-20 mt-2 max-h-52 overflow-y-auto rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
                {categoryOptions.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setFormData((current) => ({
                        ...current,
                        category,
                      }))
                      setIsCategoryMenuOpen(false)
                    }}
                    className={`transaction-option block w-full px-4 py-2 text-left text-sm transition-colors hover:bg-[#E8F3E2] hover:text-[#3D6B2F] ${
                      formData.category === category
                        ? 'bg-[#EEF7E8] text-[#2F5A24]'
                        : 'text-slate-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[#697565] px-4 py-3 font-medium text-white"
        >
          {buttonLabel}
        </button>
      </form>
    </section>
  )
}

export default TransactionFormCard
