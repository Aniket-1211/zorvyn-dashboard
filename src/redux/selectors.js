export const selectRole = (state) => state.app.role
export const selectTheme = (state) => state.app.theme
export const selectTransactions = (state) => state.app.transactions

export const selectIncome = (state) =>
  state.app.transactions
    .filter((item) => item.type === 'income')
    .reduce((total, item) => total + item.amount, 0)

export const selectExpense = (state) =>
  state.app.transactions
    .filter((item) => item.type === 'expense')
    .reduce((total, item) => total + item.amount, 0)

export const selectTotalBalance = (state) =>
  selectIncome(state) - selectExpense(state)
