import {
  useEffect,
  useMemo,
  useState,
} from 'react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import { useAuth } from '../context/AuthContext'
import {
  analyzeAssets,
  createAsset,
  fetchAssets,
  removeAsset,
  updateAsset,
} from '../services/api'
import {
  fetchMarketNews,
  fetchSentiment,
} from '../services/marketService'
import AssetCard from '../components/AssetCard'
import LoadingSkeleton from '../components/LoadingSkeleton'
import MarketNewsSection from '../components/MarketNewsSection'
import SentimentWidget from '../components/SentimentWidget'
import ConfirmModal from '../components/ConfirmModal'
import ToastStack from '../components/ToastStack'

function DashboardPage() {

  const { token, logout } = useAuth()

  const [assets, setAssets] = useState([])

  const [analytics, setAnalytics] = useState(null)

  const [marketNews, setMarketNews] = useState([])
  const [isNewsLoading, setIsNewsLoading] = useState(true)
  const [newsError, setNewsError] = useState(null)

  const [selectedTicker, setSelectedTicker] = useState('')
  const [manualTicker, setManualTicker] = useState('')
  const [sentimentData, setSentimentData] = useState(null)
  const [sentimentCache, setSentimentCache] = useState({})
  const [isSentimentLoading, setIsSentimentLoading] = useState(false)
  const [sentimentError, setSentimentError] = useState(null)

  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [savingAssetId, setSavingAssetId] = useState(null)
  const [deletingAssetId, setDeletingAssetId] = useState(null)

  const [toasts, setToasts] = useState([])

  const [deleteModal, setDeleteModal] = useState({
    open: false,
    asset: null,
  })

  const COLORS = [
    '#22c55e',
    '#3b82f6',
    '#f59e0b',
    '#ef4444',
    '#a855f7',
  ]

  const pieData =
    analytics?.assets.map(asset => ({
      name: asset.ticker,
      value: asset.currentValue,
    })) || []

  const [editingAssetId, setEditingAssetId] = useState(null)
  const [editFormData, setEditFormData] = useState({})

  const [form, setForm] = useState({
    ticker: '',
    quantity: '',
    buyPrice: '',
    assetType: 'Stock',
  })

  const assetTypeOptions = [
    'Stock',
    'Crypto',
    'ETF',
    'Bond',
    'Fund',
  ]

  const addToast = (type, message) => {
    const id = `${Date.now()}-${Math.random()}`

    setToasts((prev) => [...prev, { id, type, message }])

    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, 3200)
  }

  const dismissToast = (toastId) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== toastId))
  }

  const refreshAnalytics = async (assetList) => {
    if (assetList.length === 0) {
      setAnalytics(null)
      return
    }

    try {
      const analyticsResponse = await analyzeAssets(token, assetList)

      setAnalytics(analyticsResponse.data)
    } catch (error) {
      console.error(error)
    }
  }

  const loadAssets = async () => {
    setIsLoading(true)

    try {
      const response = await fetchAssets(token)

      setAssets(response.data)

      await refreshAnalytics(response.data)

    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadAssets()
  }, [])

  useEffect(() => {
    let isMounted = true

    const loadMarketNews = async () => {
      setIsNewsLoading(true)
      setNewsError(null)

      try {
        const response = await fetchMarketNews(token)
        const items = Array.isArray(response)
          ? response
          : response?.articles || response?.data || []

        if (isMounted) {
          setMarketNews(items)
        }
      } catch (error) {
        console.error(error)
        if (isMounted) {
          setNewsError('Unable to load market news right now.')
        }
      } finally {
        if (isMounted) {
          setIsNewsLoading(false)
        }
      }
    }

    if (token) {
      loadMarketNews()
    }

    return () => {
      isMounted = false
    }
  }, [token])

  useEffect(() => {
    if (!selectedTicker && assets.length > 0) {
      const nextTicker = assets[0]?.ticker?.toUpperCase()

      if (nextTicker) {
        setSelectedTicker(nextTicker)
        setManualTicker(nextTicker)
      }
    }
  }, [assets, selectedTicker])

  useEffect(() => {
    if (!manualTicker) {
      return
    }

    const handle = setTimeout(() => {
      const nextTicker = manualTicker.trim().toUpperCase()

      if (nextTicker && nextTicker !== selectedTicker) {
        setSelectedTicker(nextTicker)
      }
    }, 500)

    return () => clearTimeout(handle)
  }, [manualTicker, selectedTicker])

  useEffect(() => {
    let isMounted = true

    const loadSentiment = async () => {
      if (!selectedTicker) {
        setSentimentData(null)
        return
      }

      const cached = sentimentCache[selectedTicker]

      if (cached) {
        setSentimentData(cached)
        return
      }

      setIsSentimentLoading(true)
      setSentimentError(null)

      try {
        const response = await fetchSentiment(selectedTicker, token)

        if (isMounted) {
          setSentimentCache((prev) => ({
            ...prev,
            [selectedTicker]: response,
          }))
          setSentimentData(response)
        }
      } catch (error) {
        console.error(error)
        if (isMounted) {
          setSentimentError('Unable to load sentiment data right now.')
        }
      } finally {
        if (isMounted) {
          setIsSentimentLoading(false)
        }
      }
    }

    if (token) {
      loadSentiment()
    }

    return () => {
      isMounted = false
    }
  }, [selectedTicker, token, sentimentCache])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {
      setIsCreating(true)

      const payload = {
        ...form,
        quantity: Number(form.quantity),
        buyPrice: Number(form.buyPrice),
      }

      const response = await createAsset(token, payload)

      const nextAssets = [...assets, response.data]

      setAssets(nextAssets)
      await refreshAnalytics(nextAssets)

      setForm({
        ticker: '',
        quantity: '',
        buyPrice: '',
        assetType: 'Stock',
      })

      addToast('success', 'Asset added.')

    } catch (error) {
      console.error(error)
      addToast('error', 'Unable to add asset. Try again.')
    } finally {
      setIsCreating(false)
    }
  }

  const handleEditStart = (asset) => {
    setEditingAssetId(asset.id)
    setEditFormData({
      ticker: asset.ticker,
      quantity: asset.quantity,
      buyPrice: asset.buyPrice,
      assetType: asset.assetType,
    })
  }

  const handleEditChange = (event) => {
    const { name, value } = event.target

    setEditFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleEditCancel = () => {
    setEditingAssetId(null)
    setEditFormData({})
  }

  const handleEditSave = async (assetId) => {
    try {
      setSavingAssetId(assetId)

      const payload = {
        ...editFormData,
        quantity: Number(editFormData.quantity),
        buyPrice: Number(editFormData.buyPrice),
      }

      await updateAsset(token, assetId, payload)

      const nextAssets = assets.map((asset) =>
        asset.id === assetId ? { ...asset, ...payload } : asset
      )

      setAssets(nextAssets)
      await refreshAnalytics(nextAssets)
      setEditingAssetId(null)
      setEditFormData({})
      addToast('success', 'Asset updated.')

    } catch (error) {
      console.error(error)
      addToast('error', 'Update failed. Please try again.')
    } finally {
      setSavingAssetId(null)
    }
  }

  const openDeleteModal = (asset) => {
    setDeleteModal({
      open: true,
      asset,
    })
  }

  const closeDeleteModal = () => {
    setDeleteModal({
      open: false,
      asset: null,
    })
  }

  const confirmDelete = async () => {
    if (!deleteModal.asset) {
      return
    }

    const assetId = deleteModal.asset.id

    try {
      setDeletingAssetId(assetId)

      await removeAsset(token, assetId)

      const nextAssets = assets.filter(
        (asset) => asset.id !== assetId
      )

      setAssets(nextAssets)
      await refreshAnalytics(nextAssets)

      if (editingAssetId === assetId) {
        handleEditCancel()
      }

      addToast('success', 'Asset removed.')
      closeDeleteModal()

    } catch (error) {
      console.error(error)
      addToast('error', 'Delete failed. Please try again.')
    } finally {
      setDeletingAssetId(null)
    }
  }

  const formatCurrency = (value) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(value)

  const clampPercentage = (value) => {
    const numeric = Number(value)

    if (Number.isNaN(numeric)) {
      return 0
    }

    return Math.min(Math.max(numeric, 0), 100)
  }

  const normalizeNewsItem = (item, index) => {
    const title =
      item?.headline ||
      item?.title ||
      'Market update'

    const summary =
      item?.summary ||
      item?.description ||
      'Latest market coverage with key takeaways.'

    const source =
      item?.source ||
      item?.publisher ||
      'Market Watch'

    const dateValue =
      item?.publishedAt ||
      item?.publishDate ||
      item?.date

    const publishedAt = dateValue
      ? new Date(dateValue).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      })
      : 'Today'

    const image =
      item?.image ||
      item?.imageUrl ||
      item?.thumbnail

    const ticker =
      item?.ticker ||
      item?.symbol ||
      item?.category

    return {
      id: item?.id || `${title}-${index}`,
      title,
      summary,
      source,
      publishedAt,
      image,
      ticker,
      url: item?.url || item?.link,
    }
  }

  const normalizedNews = useMemo(
    () => marketNews.map(normalizeNewsItem),
    [marketNews]
  )

  const tickers = useMemo(
    () => assets
      .map((asset) => asset.ticker?.toUpperCase())
      .filter(Boolean),
    [assets]
  )

  const analyticsByTicker = useMemo(() => {
    const map = new Map()

    analytics?.assets?.forEach((asset) => {
      map.set(asset.ticker, asset)
    })

    return map
  }, [analytics])

  const displayAssets = assets.map((asset) => {
    const analytic = analyticsByTicker.get(asset.ticker)

    return {
      ...asset,
      currentPrice: analytic?.currentPrice ?? asset.currentPrice,
      currentValue: analytic?.currentValue ?? asset.currentValue,
      profitLoss: analytic?.profitLoss ?? asset.profitLoss,
      roiPercentage: analytic?.roiPercentage ?? asset.roiPercentage,
    }
  })

  const totalValue = displayAssets.reduce((sum, asset) => {
    const currentValue = asset.currentValue ??
      (asset.currentPrice != null
        ? asset.currentPrice * asset.quantity
        : 0)

    return sum + (Number(currentValue) || 0)
  }, 0)

  const totalProfit = displayAssets.reduce(
    (sum, asset) => sum + (Number(asset.profitLoss) || 0),
    0
  )

  const sentimentViewModel = useMemo(() => {
    if (!sentimentData) {
      return null
    }

    const bullish = clampPercentage(
      sentimentData.bullishPercentage ??
      sentimentData.bullishPercent ??
      sentimentData.bullish ??
      sentimentData.bullish_percent
    )

    const bearish = clampPercentage(
      sentimentData.bearishPercentage ??
      sentimentData.bearishPercent ??
      sentimentData.bearish ??
      sentimentData.bearish_percent
    )

    const score =
      sentimentData.sentimentScore ??
      sentimentData.companyNewsScore ??
      sentimentData.score ??
      0

    const buzz =
      sentimentData.buzz?.articlesInLastWeek ??
      sentimentData.buzz?.buzz ??
      sentimentData.buzz ??
      sentimentData.newsVolume ??
      sentimentData.volume ??
      '—'

    const recommendation =
      sentimentData.recommendation ||
      (score >= 0.2
        ? 'Bullish'
        : score <= -0.2
        ? 'Bearish'
        : 'Neutral')

    const recommendationTone =
      recommendation.toLowerCase().includes('bull')
        ? 'bullish'
        : recommendation.toLowerCase().includes('bear')
        ? 'bearish'
        : 'neutral'

    return {
      bullish,
      bearish,
      score: Number(score).toFixed(2),
      recommendation,
      recommendationTone,
      metrics: [
        {
          label: 'Selected Ticker',
          value: selectedTicker || '—',
        },
        {
          label: 'Sentiment Score',
          value: Number(score).toFixed(2),
          note: 'Range -1 to 1',
        },
        {
          label: 'Buzz Volume',
          value: buzz,
        },
        {
          label: 'Trend Signal',
          value: recommendation,
        },
      ],
    }
  }, [sentimentData, selectedTicker])

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
              Portfolio Overview
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-100">
              Polyglot Wealth
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Track assets, refine allocations, and stay ahead of your goals.
            </p>
          </div>
          <button
            onClick={logout}
            className="rounded-full border border-rose-500/40 px-5 py-2 text-sm font-semibold text-rose-200 transition hover:border-rose-400 hover:text-rose-100"
          >
            Logout
          </button>
        </div>

        {analytics && (
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/40">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-slate-100">
                  Portfolio Allocation
                </h2>
                <p className="mt-2 text-sm text-slate-400">
                  Current distribution based on live market pricing.
                </p>
              </div>
            </div>

            <div className="mt-6 h-80">
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={140}
                    label
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/40">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              Total Value
            </p>
            <p className="mt-3 text-2xl font-semibold text-slate-100">
              {formatCurrency(totalValue)}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Based on latest market pricing.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/40">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              Total P/L
            </p>
            <p
              className={`mt-3 text-2xl font-semibold ${
                totalProfit >= 0
                  ? 'text-emerald-300'
                  : 'text-rose-300'
              }`}
            >
              {formatCurrency(totalProfit)}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Aggregate gain across positions.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/40">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              Active Assets
            </p>
            <p className="mt-3 text-2xl font-semibold text-slate-100">
              {displayAssets.length}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Positions tracked in your portfolio.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/40">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-100">
                Add Asset
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Log new positions to keep your portfolio current.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-6 grid gap-4 md:grid-cols-4"
          >
            <input
              type="text"
              name="ticker"
              placeholder="Ticker"
              value={form.ticker}
              onChange={handleChange}
              className="rounded-lg border border-slate-700/70 bg-slate-800/70 px-3 py-2 text-sm text-slate-100 shadow-inner outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20"
            />
            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              value={form.quantity}
              onChange={handleChange}
              className="rounded-lg border border-slate-700/70 bg-slate-800/70 px-3 py-2 text-sm text-slate-100 shadow-inner outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20"
            />
            <input
              type="number"
              name="buyPrice"
              placeholder="Buy Price"
              value={form.buyPrice}
              onChange={handleChange}
              className="rounded-lg border border-slate-700/70 bg-slate-800/70 px-3 py-2 text-sm text-slate-100 shadow-inner outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20"
            />
            <select
              name="assetType"
              value={form.assetType}
              onChange={handleChange}
              className="rounded-lg border border-slate-700/70 bg-slate-800/70 px-3 py-2 text-sm text-slate-100 shadow-inner outline-none transition focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20"
            >
              {assetTypeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <button
              type="submit"
              disabled={isCreating}
              className="md:col-span-4 rounded-full bg-emerald-500 px-6 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isCreating ? 'Adding...' : 'Add Asset'}
            </button>
          </form>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-100">
              Portfolio
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Inline edit any asset without leaving the overview.
            </p>
          </div>
        </div>

        {isLoading && (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <LoadingSkeleton key={item} className="h-64" />
            ))}
          </div>
        )}

        {!isLoading && displayAssets.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 p-8 text-center">
            <h3 className="text-xl font-semibold text-slate-100">
              No assets yet
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Add your first position to start tracking performance.
            </p>
          </div>
        )}

        {!isLoading && displayAssets.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {displayAssets.map((asset) => (
              <AssetCard
                key={asset.id ?? asset.ticker}
                asset={asset}
                isEditing={editingAssetId === asset.id}
                editFormData={editFormData}
                onEditChange={handleEditChange}
                onEditStart={handleEditStart}
                onEditCancel={handleEditCancel}
                onEditSave={handleEditSave}
                onRequestDelete={openDeleteModal}
                isSaving={savingAssetId === asset.id}
                isDeleting={deletingAssetId === asset.id}
                formatCurrency={formatCurrency}
                assetTypeOptions={assetTypeOptions}
              />
            ))}
          </div>
        )}

        <SentimentWidget
          tickers={tickers}
          selectedTicker={selectedTicker}
          onSelectTicker={(ticker) => {
            setSelectedTicker(ticker)
            setManualTicker(ticker)
          }}
          manualTicker={manualTicker}
          onManualTickerChange={setManualTicker}
          sentiment={sentimentViewModel}
          isLoading={isSentimentLoading}
          error={sentimentError}
        />

        <MarketNewsSection
          items={normalizedNews}
          isLoading={isNewsLoading}
          error={newsError}
        />
      </div>

      <ConfirmModal
        open={deleteModal.open}
        title="Delete asset?"
        message={`Remove ${deleteModal.asset?.ticker || 'this asset'} from your portfolio? This action cannot be undone.`}
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={confirmDelete}
        onCancel={closeDeleteModal}
        isBusy={deletingAssetId != null}
      />

      <ToastStack
        toasts={toasts}
        onDismiss={dismissToast}
      />
    </div>
  )
}

export default DashboardPage