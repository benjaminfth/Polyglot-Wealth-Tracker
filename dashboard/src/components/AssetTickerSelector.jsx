function AssetTickerSelector({
  tickers,
  selectedTicker,
  onSelect,
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {tickers.map((ticker) => {
        const isActive = ticker === selectedTicker

        return (
          <button
            key={ticker}
            type="button"
            onClick={() => onSelect(ticker)}
            className={`rounded-full border px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] transition ${
              isActive
                ? 'border-emerald-400/70 bg-emerald-500/10 text-emerald-200'
                : 'border-slate-700 text-slate-300 hover:border-emerald-400/40 hover:text-emerald-200'
            }`}
          >
            {ticker}
          </button>
        )
      })}
    </div>
  )
}

export default AssetTickerSelector
