function LoadingSkeleton({ className }) {
  return (
    <div
      className={`animate-pulse rounded-2xl border border-slate-800/70 bg-slate-900/60 ${className || ''}`}
    />
  )
}

export default LoadingSkeleton
