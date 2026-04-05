import { useSelector } from 'react-redux'
import CategoryBreakdown from '../components/charts/CategoryBreakdown.jsx'
import TimeBasedVisualization from '../components/charts/TimeBasedVisualization.jsx'
import SummaryCard from '../components/SummaryCard.jsx'
import {
  selectExpense,
  selectIncome,
  selectTotalBalance,
} from '../redux/selectors.js'

const formatCurrency = (value) => `Rs. ${value.toLocaleString()}`

function Home() {
  const totalBalance = useSelector(selectTotalBalance)
  const income = useSelector(selectIncome)
  const expense = useSelector(selectExpense)

  const cards = [
    {
      title: 'Net Balance',
      amount: formatCurrency(totalBalance),
      accent: 'bg-sky-500',
    },
    {
      title: 'Income',
      amount: formatCurrency(income),
      accent: 'bg-emerald-500',
    },
    {
      title: 'Expense',
      amount: formatCurrency(expense),
      accent: 'bg-rose-500',
    },
  ]

  return (
    <main className="px-4 py-8 sm:px-6">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#648DB3] sm:text-5xl">
            Dashboard
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
            Track balances, monitor recent movement, and understand your financial picture in one
            place.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((card) => (
            <SummaryCard
              key={card.title}
              title={card.title}
              amount={card.amount}
              accent={card.accent}
            />
          ))}
        </div>
        <div className="mt-8">
          <TimeBasedVisualization />
        </div>
        <div className="mt-8">
          <CategoryBreakdown />
        </div>
      </section>
    </main>
  )
}

export default Home
