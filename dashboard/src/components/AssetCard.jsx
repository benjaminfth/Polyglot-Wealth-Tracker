function AssetCard({
  asset,
  isEditing,
  editFormData,
  onEditChange,
  onEditStart,
  onEditCancel,
  onEditSave,
  onRequestDelete,
  isSaving,
  isDeleting,
  formatCurrency,
  assetTypeOptions,
}) {
  const profitClass =
    asset.profitLoss >= 0
      ? 'text-emerald-400'
      : 'text-rose-400'

  const roiClass =
    asset.roiPercentage >= 0
      ? 'text-emerald-400'
      : 'text-rose-400'

  const inputClass =
    'w-full rounded-lg border border-slate-700/70 bg-slate-800/70 px-3 py-2 text-sm text-slate-100 shadow-inner outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20'

  return (
    <div className="group relative rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/40 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/40">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            {asset.assetType}
          </p>
          {isEditing ? (
            <input
              type="text"
              name="ticker"
              value={editFormData.ticker}
              onChange={onEditChange}
              className={`${inputClass} mt-2 max-w-[180px]`}
              placeholder="Ticker"
            />
          ) : (
            <h3 className="mt-2 text-2xl font-semibold text-slate-100">
              {asset.ticker}
            </h3>
          )}
        </div>
        {!isEditing && (
          <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs text-slate-300">
            {asset.quantity} units
          </span>
        )}
      </div>

      <div className="mt-5 grid gap-4 text-sm text-slate-300">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Quantity
            </p>
            {isEditing ? (
              <input
                type="number"
                name="quantity"
                value={editFormData.quantity}
                onChange={onEditChange}
                className={`${inputClass} mt-2`}
              />
            ) : (
              <p className="mt-2 text-base text-slate-100">
                {asset.quantity}
              </p>
            )}
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Buy Price
            </p>
            {isEditing ? (
              <input
                type="number"
                name="buyPrice"
                value={editFormData.buyPrice}
                onChange={onEditChange}
                className={`${inputClass} mt-2`}
              />
            ) : (
              <p className="mt-2 text-base text-slate-100">
                {formatCurrency(asset.buyPrice)}
              </p>
            )}
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Asset Type
          </p>
          {isEditing ? (
            <select
              name="assetType"
              value={editFormData.assetType}
              onChange={onEditChange}
              className={`${inputClass} mt-2`}
            >
              {assetTypeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <p className="mt-2 text-base text-slate-100">
              {asset.assetType}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Current Price
            </p>
            <p className="mt-2 text-base text-slate-100">
              {asset.currentPrice != null
                ? formatCurrency(asset.currentPrice)
                : '—'}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Profit / Loss
            </p>
            <p className={`mt-2 text-base ${profitClass}`}>
              {asset.profitLoss != null
                ? formatCurrency(asset.profitLoss)
                : '—'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              ROI
            </p>
            <p className={`mt-2 text-base ${roiClass}`}>
              {asset.roiPercentage != null
                ? `${asset.roiPercentage}%`
                : '—'}
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Current Value
            </p>
            <p className="mt-2 text-base text-slate-100">
              {asset.currentValue != null
                ? formatCurrency(asset.currentValue)
                : '—'}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {isEditing ? (
          <>
            <button
              type="button"
              onClick={() => onEditSave(asset.id)}
              disabled={isSaving}
              className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              onClick={onEditCancel}
              disabled={isSaving}
              className="rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => onEditStart(asset)}
              className="rounded-full border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:border-emerald-400/60 hover:text-emerald-200"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => onRequestDelete(asset)}
              disabled={isDeleting}
              className="rounded-full border border-rose-500/40 px-4 py-2 text-sm font-semibold text-rose-300 transition hover:border-rose-400 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default AssetCard
