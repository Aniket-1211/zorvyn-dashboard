import { useState } from 'react'
import CategoryBreakdown from '../components/charts/CategoryBreakdown.jsx'
import MonthlyComparison from '../components/charts/MonthlyComparison.jsx'

function Insights() {
  const [activeInsight, setActiveInsight] = useState('category-breakdown')

  return (
    <main className="px-4 py-8 sm:px-6">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#648DB3] sm:text-5xl">
            Insights
          </h1>
          <p className="mx-auto mt-3 max-w-4xl text-sm leading-7 text-slate-500 sm:text-base">
            Explore visual trends across categories and months to better understand spending and
            income behavior.
          </p>
        </div>
        <div className="mb-6 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            className={`insight-tab rounded-lg px-5 py-3 text-sm font-medium shadow-sm ${
              activeInsight === 'category-breakdown'
                ? 'bg-[#648DB3] text-white'
                : 'bg-[#EEF6FF] text-slate-700'
            }`}
            onClick={() => setActiveInsight('category-breakdown')}
          >
            Category Breakdown
          </button>
          <button
            type="button"
            className={`insight-tab rounded-lg px-5 py-3 text-sm font-medium shadow-sm ${
              activeInsight === 'monthly-comparison'
                ? 'bg-[#648DB3] text-white'
                : 'bg-[#EEF6FF] text-slate-700'
            }`}
            onClick={() => setActiveInsight('monthly-comparison')}
          >
            Monthly Comparison
          </button>
        </div>
        {activeInsight === 'category-breakdown' ? <CategoryBreakdown /> : null}
        {activeInsight === 'monthly-comparison' ? <MonthlyComparison /> : null}
      </section>
    </main>
  )
}

export default Insights
