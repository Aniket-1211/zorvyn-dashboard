import { createSlice } from '@reduxjs/toolkit'
import { getValidCategoryByType } from '../constants/categories.js'

export const defaultAppState = {
  role: 'viewer',
  theme: 'light',
  transactions: [
    {
      id: '1',
      date: '2026-04-01',
      amount: 4800,
      category: 'Salary',
      type: 'income',
    },
    {
      id: '2',
      date: '2026-04-02',
      amount: 1200,
      category: 'Food',
      type: 'expense',
    },
    {
      id: '3',
      date: '2026-04-03',
      amount: 2500,
      category: 'Freelance',
      type: 'income',
    },
    {
      id: '4',
      date: '2026-04-03',
      amount: 800,
      category: 'Transport',
      type: 'expense',
    },
    {
      id: '5',
      date: '2026-01-05',
      amount: 4500,
      category: 'Salary',
      type: 'income',
    },
    {
      id: '6',
      date: '2026-01-12',
      amount: 1800,
      category: 'Groceries',
      type: 'expense',
    },
    {
      id: '7',
      date: '2026-02-03',
      amount: 4700,
      category: 'Salary',
      type: 'income',
    },
    {
      id: '8',
      date: '2026-02-16',
      amount: 2200,
      category: 'Utilities',
      type: 'expense',
    },
    {
      id: '9',
      date: '2026-03-01',
      amount: 4900,
      category: 'Salary',
      type: 'income',
    },
    {
      id: '10',
      date: '2026-03-08',
      amount: 3500,
      category: 'Shopping',
      type: 'expense',
    },
    {
      id: '11',
      date: '2026-03-19',
      amount: 6000,
      category: 'Bonus',
      type: 'income',
    },
    {
      id: '12',
      date: '2026-04-04',
      amount: 2600,
      category: 'Entertainment',
      type: 'expense',
    },
    {
      id: '13',
      date: '2026-01-22',
      amount: 3200,
      category: 'Rent',
      type: 'expense',
    },
    {
      id: '14',
      date: '2026-02-24',
      amount: 1400,
      category: 'Food',
      type: 'expense',
    },
    {
      id: '15',
      date: '2026-03-25',
      amount: 1900,
      category: 'Transport',
      type: 'expense',
    },
    {
      id: '16',
      date: '2026-04-05',
      amount: 4100,
      category: 'Bills',
      type: 'expense',
    },
  ],
}

const normalizeTransaction = (transaction) => ({
  ...transaction,
  category: getValidCategoryByType(transaction.type, transaction.category),
})

const appSlice = createSlice({
  name: 'app',
  initialState: defaultAppState,
  reducers: {
    setRole: (state, action) => {
      state.role = action.payload
    },
    setTheme: (state, action) => {
      state.theme = action.payload
    },
    addTransaction: (state, action) => {
      state.transactions.push(normalizeTransaction(action.payload))
    },
    updateTransaction: (state, action) => {
      state.transactions = state.transactions.map((transaction) =>
        transaction.id === action.payload.id ? normalizeTransaction(action.payload) : transaction
      )
    },
    removeTransaction: (state, action) => {
      state.transactions = state.transactions.filter(
        (transaction) => transaction.id !== action.payload
      )
    },
  },
})

export const {
  setRole,
  setTheme,
  addTransaction,
  updateTransaction,
  removeTransaction,
} = appSlice.actions

export default appSlice.reducer
