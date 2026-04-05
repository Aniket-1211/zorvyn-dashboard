import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js'
import { Pie } from 'react-chartjs-2'
import { useSelector } from 'react-redux'
import { selectTransactions } from '../../redux/selectors.js'

ChartJS.register(ArcElement, Tooltip, Legend)
let delayed

const chartColors = [
  '#4E79A7',
  '#F28E2B',
  '#59A14F',
  '#E15759',
  '#76B7B2',
  '#EDC948',
  '#B07AA1',
  '#FF9DA7',
  '#9C755F',
  '#BAB0AC',
  '#7BC74D',
]

const categoryColorMap = {
  Bills: '#E15759',
}

const buildCategoryTotals = (transactions) => {
  const totals = {}

  transactions.forEach((transaction) => {
    totals[transaction.category] = (totals[transaction.category] ?? 0) + transaction.amount
  })

  return totals
}

function CategoryBreakdown() {
  const transactions = useSelector(selectTransactions)
  const categoryTotals = buildCategoryTotals(transactions)
  const labels = Object.keys(categoryTotals)
  const totalDuration = 36000
  const delayBetweenSlices = labels.length > 0 ? totalDuration / labels.length : 0

  const data = {
    labels,
    datasets: [
      {
        label: 'Category Total',
        data: labels.map((label) => categoryTotals[label]),
        backgroundColor: labels.map(
          (label, index) => categoryColorMap[label] ?? chartColors[index % chartColors.length]
        ),
        borderColor: '#FFFFFF',
        borderWidth: 2,
      },
    ],
  }

  const config = {
    responsive: true,
    animation: {
      onComplete: () => {
        delayed = true
      },
    },
    animations: {
      circumference: {
        easing: 'linear',
        duration: delayBetweenSlices,
        from: 0,
        delay(context) {
          if (context.type !== 'data' || delayed) {
            return 0
          }

          return context.dataIndex * delayBetweenSlices
        },
      },
      outerRadius: {
        easing: 'easeOutCubic',
        duration: delayBetweenSlices,
        from: 0,
        delay(context) {
          if (context.type !== 'data' || delayed) {
            return 0
          }

          return context.dataIndex * delayBetweenSlices
        },
      },
    },
    plugins: {
      legend: {
        position: 'top',
        align: 'center',
        labels: {
          boxWidth: 14,
          padding: 16,
        },
      },
    },
  }

  return (
    <section className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-center text-xl font-semibold text-slate-900">Category Comparison</h2>
      {labels.length > 0 ? (
        <div className="mx-auto mt-6 flex h-[26rem] max-w-3xl items-center justify-center">
          <Pie data={data} options={config} />
        </div>
      ) : (
        <p className="mt-6 text-center text-sm text-slate-500">
          No transactions available for category insights.
        </p>
      )}
    </section>
  )
}

export default CategoryBreakdown
