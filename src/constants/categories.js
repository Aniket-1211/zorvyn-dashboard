export const incomeCategories = ['Salary', 'Freelance', 'Bonus', 'Business', 'Investment']

export const expenseCategories = [
  'Food',
  'Transport',
  'Groceries',
  'Utilities',
  'Shopping',
  'Entertainment',
  'Rent',
  'Bills',
  'Health',
  'Education',
  'Miscellaneous',
]

export const transactionCategories = {
  income: incomeCategories,
  expense: expenseCategories,
}

export const getDefaultCategoryByType = (type) => transactionCategories[type]?.[0] ?? ''

export const getValidCategoryByType = (type, category) => {
  const categories = transactionCategories[type] ?? []

  if (categories.includes(category)) {
    return category
  }

  return categories[0] ?? ''
}
