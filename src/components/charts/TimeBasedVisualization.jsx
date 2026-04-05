import {
  BarElement,
  CategoryScale,
  LinearScale,
  Chart as ChartJS,
  Legend,
  Title,
  Tooltip,
} from 'chart.js'
import { useEffect, useRef, useState } from 'react'
import { Bar } from 'react-chartjs-2'
import { useSelector } from 'react-redux'
import { selectTransactions } from '../../redux/selectors.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)
let delayed

const rangeOptions = [7, 15, 30]

const formatDayLabel = (date) =>
  date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
  })

const buildRangeDays = (endDate, range) => {
  const days = []

  for (let index = range - 1; index >= 0; index -= 1) {
    const day = new Date(endDate)
    day.setDate(endDate.getDate() - index)
    days.push(day)
  }

  return days
}

const buildDailyTotals = (transactions, range) => {
  if (transactions.length === 0) {
    return {
      labels: [],
      incomeData: [],
      expenseData: [],
    }
  }

  const latestTransactionDate = new Date(
    [...transactions].sort((first, second) => second.date.localeCompare(first.date))[0].date
  )
  const days = buildRangeDays(latestTransactionDate, range)
  const totalsByDay = Object.fromEntries(
    days.map((day) => [
      day.toISOString().slice(0, 10),
      {
        income: 0,
        expense: 0,
      },
    ])
  )

  transactions.forEach((transaction) => {
    if (!totalsByDay[transaction.date]) {
      return
    }

    totalsByDay[transaction.date][transaction.type] += transaction.amount
  })

  return {
    labels: days.map((day) => formatDayLabel(day)),
    incomeData: days.map((day) => totalsByDay[day.toISOString().slice(0, 10)].income),
    expenseData: days.map((day) => -totalsByDay[day.toISOString().slice(0, 10)].expense),
  }
}

function TimeBasedVisualization() {
  const transactions = useSelector(selectTransactions)
  const [selectedRange, setSelectedRange] = useState(7)
  const [isRangeOpen, setIsRangeOpen] = useState(false)
  const rangeMenuRef = useRef(null)
  const { labels, incomeData, expenseData } = buildDailyTotals(transactions, selectedRange)

  const data = {
    labels,
    datasets: [
      {
        label: 'Income',
        data: incomeData,
        borderColor: '#08CB00',
        backgroundColor: 'rgba(8, 203, 0, 0.35)',
        borderWidth: 1,
      },
      {
        label: 'Expense',
        data: expenseData,
        borderColor: '#F45B26',
        backgroundColor: 'rgba(244, 91, 38, 0.35)',
        borderWidth: 1,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      onComplete: () => {
        delayed = true
      },
      delay: (context) => {
        let delay = 0

        if (context.type === 'data' && context.mode === 'default' && !delayed) {
          delay = context.dataIndex * 900 + context.datasetIndex * 300
        }

        return delay
      },
    },
    plugins: {
      legend: {
        position: 'top',
        align: 'center',
      },
      title: {
        display: false,
        text: 'Chart.js Bar Chart',
      },
    },
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false,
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

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!rangeMenuRef.current?.contains(event.target)) {
        setIsRangeOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
    }
  }, [])

  return (
    <section className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col items-center justify-center gap-4">
        <h2 className="text-center text-xl font-semibold text-slate-900">Time Based Visualization</h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="px-1 text-sm font-medium text-slate-600">Recent Transactions</span>
          <div className="relative" ref={rangeMenuRef}>
            <button
              type="button"
              onClick={() => setIsRangeOpen((current) => !current)}
              className="time-range-select flex min-w-36 items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300"
            >
              <span>{selectedRange} Days</span>
              <span className="ml-3 text-xs text-slate-500">{isRangeOpen ? '^' : 'v'}</span>
            </button>
            {isRangeOpen ? (
              <div className="time-range-menu absolute left-0 top-full z-10 mt-2 min-w-36 rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
                <div className="space-y-1">
                  {rangeOptions.map((range) => (
                    <button
                      key={range}
                      type="button"
                      className={`time-range-option block w-full px-4 py-2 text-left text-sm transition-colors hover:bg-[#E8F3E2] hover:text-[#3D6B2F] ${
                        selectedRange === range ? 'bg-[#EEF3F8] text-[#35506B]' : 'text-slate-700'
                      }`}
                      onClick={() => {
                        setSelectedRange(range)
                        setIsRangeOpen(false)
                      }}
                    >
                      {range} Days
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      {labels.length > 0 ? (
        <div className="mx-auto mt-6 h-80 max-w-3xl">
          <Bar data={data} options={options} />
        </div>
      ) : (
        <p className="mt-6 text-center text-sm text-slate-500">
          No recent transactions available for visualization.
        </p>
      )}
    </section>
  )
}

export default TimeBasedVisualization
