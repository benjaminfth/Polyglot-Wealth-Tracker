import AssetTickerSelector from './AssetTickerSelector'
import LoadingSkeleton from './LoadingSkeleton'

function SentimentWidget({
  tickers,
  selectedTicker,
  onSelectTicker,
  manualTicker,
  onManualTickerChange,
  sentiment,
  isLoading,
  error,
}) {
  return (
    <section className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/40">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-100">
            Sentiment Analysis
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Gauge market mood before making your next move.
          </p>
        </div>
        <div className="w-full max-w-xs">
          <input
            type="text"
            value={manualTicker}
            onChange={(event) => onManualTickerChange(event.target.value)}
            placeholder="Enter ticker"
            className="w-full rounded-full border border-slate-700/70 bg-slate-800/70 px-4 py-2 text-sm text-slate-100 shadow-inner outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20"
          />
        </div>
      </div>

      {tickers.length > 0 && (
        <div className="mt-4">
          <AssetTickerSelector
            tickers={tickers}
            selectedTicker={selectedTicker}
            onSelect={onSelectTicker}
          />
        </div>
      )}

      {isLoading && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <LoadingSkeleton className="h-28" />
          <LoadingSkeleton className="h-28" />
        </div>
      )}

      {!isLoading && error && (
        <div className="mt-6 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-5 text-sm text-rose-200">
          {error}
        </div>
      )}

      {!isLoading && !error && !sentiment && (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 p-6 text-center">
          <h3 className="text-lg font-semibold text-slate-100">
            Select a ticker to view sentiment
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            Choose a portfolio asset or enter a ticker to continue.
          </p>
        </div>
      )}

      {!isLoading && !error && sentiment && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {sentiment.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                {metric.label}
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-100">
                {metric.value}
              </p>
              {metric.note && (
                <p className="mt-1 text-xs text-slate-500">
                  {metric.note}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {!isLoading && !error && sentiment && (
        <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
              <span>Bullish</span>
              <span>{sentiment.bullish}%</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-slate-800">
              <div
                className="h-2 rounded-full bg-emerald-400 transition-all"
                style={{ width: `${sentiment.bullish}%` }}
              />
            </div>
            <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
              <span>Bearish</span>
              <span>{sentiment.bearish}%</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-slate-800">
              <div
                className="h-2 rounded-full bg-rose-400 transition-all"
                style={{ width: `${sentiment.bearish}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              Recommendation
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                  sentiment.recommendationTone === 'bullish'
                    ? 'bg-emerald-500/15 text-emerald-200'
                    : sentiment.recommendationTone === 'bearish'
                    ? 'bg-rose-500/15 text-rose-200'
                    : 'bg-slate-700/40 text-slate-200'
                }`}
              >
                {sentiment.recommendation}
              </span>
              <span className="text-sm text-slate-300">
                Score {sentiment.score}
              </span>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Updated moments ago based on fresh headlines.
            </p>
          </div>
        </div>
      )}
    </section>
  )
}

export default SentimentWidget
