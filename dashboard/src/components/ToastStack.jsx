function ToastStack({ toasts, onDismiss }) {
  return (
    <div className="fixed right-6 top-6 z-50 flex w-full max-w-xs flex-col gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`rounded-2xl border px-4 py-3 text-sm shadow-lg backdrop-blur ${
            toast.type === 'success'
              ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200'
              : 'border-rose-400/40 bg-rose-500/10 text-rose-200'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="text-xs uppercase tracking-wider"
            >
              Close
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ToastStack
