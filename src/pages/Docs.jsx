const pageDetails = [
  {
    title: 'Home',
    accent: 'bg-[#648DB3]',
    panelClass: 'bg-[linear-gradient(135deg,#F5FAFF_0%,#EAF3FB_100%)] border-[#D5E6F7]',
    description:
      'The Home page provides the main dashboard view with balances, recent activity, and category-level summaries.',
    highlights: [
      'Review balance, income, and expense from the top summary cards.',
      'Use Time Based Visualization to track recent income and expense trends.',
      'Use Category Breakdown to understand how transactions are distributed.',
    ],
  },
  {
    title: 'Insights',
    accent: 'bg-[#7BC74D]',
    panelClass: 'bg-[linear-gradient(135deg,#F6FDEA_0%,#EBF7DD_100%)] border-[#DCEFC0]',
    description:
      'The Insights page is focused on visual analysis and comparison through dedicated charts.',
    highlights: [
      'Category Breakdown reveals category-wise financial distribution.',
      'Monthly Comparison helps compare income and expense across months.',
      'Use the insight toggle to switch between chart views quickly.',
    ],
  },
  {
    title: 'Transactions',
    accent: 'bg-[#F45B26]',
    panelClass: 'bg-[linear-gradient(135deg,#FFF6F1_0%,#FDEADE_100%)] border-[#F5D3C2]',
    description:
      'The Transactions page is the operational area for managing records with filtering, sorting, and editing tools.',
    highlights: [
      'Add, edit, and delete transactions from a single interface.',
      'Apply filters and sorting to inspect recent or specific records.',
      'View transactions in a structured table with quick access controls.',
    ],
  },
]

const featureDetails = [
  {
    title: 'Role Toggle',
    cardClass: 'bg-[linear-gradient(135deg,#F8FBFF_0%,#EEF5FB_100%)]',
    text: 'Switch between User and Admin modes to control whether management actions like edit and delete are available.',
  },
  {
    title: 'Theme Toggle',
    cardClass: 'bg-[linear-gradient(135deg,#F9FCF5_0%,#EEF6E4_100%)]',
    text: 'Move between Light and Dark themes to keep the interface comfortable in different viewing conditions.',
  },
  {
    title: 'Data Persistence',
    cardClass: 'bg-[linear-gradient(135deg,#FFF9F3_0%,#FBEEDF_100%)]',
    text: 'Transactions, role, and theme are stored locally so the app remembers your state after refresh.',
  },
  {
    title: 'Skills Used',
    cardClass: 'bg-[linear-gradient(135deg,#F7F7FF_0%,#ECECFA_100%)]',
    text: 'This project is built with React, Redux Toolkit, React Router, Chart.js, Tailwind CSS, localStorage-based persistence for frontend state management, and Codex.',
  },
]

function Docs() {
  return (
    <main className="px-4 py-8 sm:px-6">
      <section className="mx-auto max-w-6xl">
        <div className="about-shell overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
          <div className="about-hero bg-[linear-gradient(135deg,#648DB3_0%,#8EB7DB_48%,#EAF3FB_100%)] px-6 py-12 text-slate-900 sm:px-10">
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
              Docs for navigating the Zorvyn finance dashboard.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
              This page explains what each section of the app does and how the main controls,
              charts, and management features work together.
            </p>
          </div>

          <div className="grid gap-6 px-6 py-8 sm:px-10 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <h2 className="text-center text-2xl font-semibold text-slate-900">Page Guide</h2>
              <div className="mt-6 grid gap-5">
                {pageDetails.map((page) => (
                  <article
                    key={page.title}
                    className={`about-panel rounded-2xl border p-6 shadow-sm ${page.panelClass}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`h-3 w-3 rounded-full ${page.accent}`}></span>
                      <h3 className="text-xl font-semibold text-slate-900">{page.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{page.description}</p>
                    <div className="mt-4 grid gap-2">
                      {page.highlights.map((highlight) => (
                        <p key={highlight} className="text-sm text-slate-700">
                          {highlight}
                        </p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <div className="about-accent mt-5 rounded-2xl border border-slate-200 bg-[#EAF3FB] p-6 shadow-sm">
                <h2 className="text-xl font-semibold text-slate-900">How To Use It</h2>
                <p className="mt-3 text-sm leading-7 text-slate-700">
                  Start from the Dashboard for overview metrics, move to Insights for deeper chart
                  analysis, and use Transactions whenever you need to manage or review records.
                </p>
              </div>
            </div>

            <aside className="space-y-5 lg:pt-[3.25rem]">
              <div className="about-panel rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                <h2 className="text-center text-2xl font-semibold text-slate-900">Key Features</h2>
                <div className="mt-5 space-y-4">
                  {featureDetails.map((feature) => (
                    <div
                      key={feature.title}
                      className={`about-card rounded-xl p-4 ring-1 ring-slate-200 ${feature.cardClass}`}
                    >
                      <h3 className="text-base font-semibold text-slate-900">{feature.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{feature.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Docs
