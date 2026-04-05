function SummaryCard({ title, amount, accent, delay = '0s' }) {
  return (
    <article className="mx-auto w-full max-w-[21rem] rounded-2xl bg-[#E4EDCF] p-6 shadow-sm ring-1 ring-slate-200">
      <div
        className={`summary-accent-line mb-5 mx-auto h-2 w-[90%] rounded-full ${accent}`}
        style={{ animationDelay: delay }}
      ></div>
      <p className="text-center text-base font-medium uppercase tracking-[0.18em] text-slate-500">
        {title}
      </p>
      <h2 className="mt-3 text-center text-2xl font-semibold text-slate-900">{amount}</h2>
    </article>
  )
}

export default SummaryCard
