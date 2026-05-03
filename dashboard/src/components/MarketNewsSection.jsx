import LoadingSkeleton from './LoadingSkeleton'
import NewsCard from './NewsCard'

function MarketNewsSection({
  items,
  isLoading,
  error,
}) {
  return (
    <section className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/40">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-100">
            Market News
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Real-time headlines shaping today’s market narrative.
          </p>
        </div>
      </div>

      {isLoading && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[1, 2, 3, 4].map((item) => (
            <LoadingSkeleton key={item} className="h-60" />
          ))}
        </div>
      )}

      {!isLoading && error && (
        <div className="mt-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-5 text-sm text-rose-200">
          {error}
        </div>
      )}

      {!isLoading && !error && items.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 p-6 text-center">
          <h3 className="text-lg font-semibold text-slate-100">
            No market news available
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            Check back later for fresh headlines.
          </p>
        </div>
      )}

      {!isLoading && !error && items.length > 0 && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {items.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </section>
  )
}

export default MarketNewsSection
