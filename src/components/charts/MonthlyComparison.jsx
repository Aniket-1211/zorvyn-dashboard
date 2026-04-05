import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Title,
  Tooltip,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'
import { useSelector } from 'react-redux'
import { selectTransactions } from '../../redux/selectors.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)
let delayed

const formatMonthLabel = (value) =>
  new Date(`${value}-01`).toLocaleDateString('en-US', {
    month: 'short',
    year: '2-digit',
  })

const buildMonthlyTotals = (transactions) => {
  const monthlyTotals = {}

  transactions.forEach((transaction) => {
    const monthKey = transaction.date.slice(0, 7)

    if (!monthlyTotals[monthKey]) {
      monthlyTotals[monthKey] = {
        income: 0,
        expense: 0,
      }
    }

    monthlyTotals[monthKey][transaction.type] += transaction.amount
  })

  return monthlyTotals
}

function MonthlyComparison() {
  const transactions = useSelector(selectTransactions)
  const monthlyTotals = buildMonthlyTotals(transactions)
  const monthKeys = Object.keys(monthlyTotals).sort()

  const labels = monthKeys.map((monthKey) => formatMonthLabel(monthKey))

  const data = {
    labels: monthKeys.map((monthKey) => formatMonthLabel(monthKey)),
    datasets: [
      {
        label: 'Income',
        data: monthKeys.map((monthKey) => monthlyTotals[monthKey].income),
        backgroundColor: 'rgba(72, 238, 54, 0.82)',
        borderRadius: 8,
        stack: 'Stack 0',
        categoryPercentage: 0.9,
        barPercentage: 0.95,
        maxBarThickness: 42,
      },
      {
        label: 'Expense',
        data: monthKeys.map((monthKey) => -monthlyTotals[monthKey].expense),
        backgroundColor: '#F45B26',
        borderRadius: 8,
        stack: 'Stack 0',
        categoryPercentage: 0.9,
        barPercentage: 0.95,
        maxBarThickness: 42,
      },
    ],
  }

  const config = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1600,
      onComplete: () => {
        delayed = true
      },
      delay: (context) => {
        if (context.type === 'data' && context.mode === 'default' && !delayed) {
          return context.dataIndex * 1700
        }

        return 0
      },
    },
    interaction: {
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
      },
    },
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false,
        },
        ticks: {
          padding: 0,
        },
      },
      y: {
        stacked: true,
        beginAtZero: true,
        ticks: {
          callback: (value) => `Rs. ${value.toLocaleString()}`,
        },
      },
    },
  }

  return (
    <section className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-center text-xl font-semibold text-slate-900">Monthly Comparison</h2>
      {monthKeys.length > 0 ? (
        <div className="mx-auto mt-6 h-72 max-w-3xl">
          <Bar data={{ ...data, labels }} options={config} />
        </div>
      ) : (
        <p className="mt-6 text-sm text-slate-500">No transactions available for comparison.</p>
      )}
    </section>
  )
}

export default MonthlyComparison
