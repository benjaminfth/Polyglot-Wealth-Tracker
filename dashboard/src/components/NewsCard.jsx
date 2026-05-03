function NewsCard({ article }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/70 shadow-lg shadow-slate-950/40 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40">
      {article.image && (
        <div className="h-40 w-full overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      )}
      <div className="flex h-full flex-col gap-4 p-5">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500">
          <span>{article.source}</span>
          <span>{article.publishedAt}</span>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-100">
            {article.title}
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            {article.summary}
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between">
          {article.ticker && (
            <span className="rounded-full border border-emerald-400/40 px-3 py-1 text-xs text-emerald-200">
              {article.ticker}
            </span>
          )}
          {article.url && (
            <a
              href={article.url}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-emerald-200 transition hover:text-emerald-100"
            >
              Read more
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default NewsCard
