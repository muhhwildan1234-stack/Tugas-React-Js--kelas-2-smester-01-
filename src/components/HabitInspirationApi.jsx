import { useEffect, useState } from 'react'

export default function HabitInspirationApi() {
  const [quoteData, setQuoteData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')
  const [reloadTick, setReloadTick] = useState(0)

  useEffect(() => {
    let active = true

    async function loadQuote() {
      setLoading(true)
      setErrorMsg('')

      try {
        const res = await fetch('https://dummyjson.com/quotes/random')
        if (!res.ok) {
          throw new Error(`Gagal memuat inspirasi (kode ${res.status}).`)
        }
        const data = await res.json()
        if (active) {
          setQuoteData(data)
        }
      } catch (err) {
        if (active) {
          setErrorMsg(
            err?.message || 'Tidak dapat mengambil data inspirasi saat ini.'
          )
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadQuote()

    return () => {
      active = false
    }
  }, [reloadTick])

  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-slate-900">
          Inspirasi Konsistensi (API)
        </h2>
        <button
          type="button"
          onClick={() => setReloadTick((prev) => prev + 1)}
          className="px-3 py-1 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          Muat Ulang
        </button>
      </div>

      {loading && (
        <p className="text-sm text-slate-500">
          Memuat inspirasi harian...
        </p>
      )}

      {!loading && errorMsg && (
        <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
          {errorMsg}
        </div>
      )}

      {!loading && !errorMsg && quoteData && (
        <blockquote className="space-y-1">
          <p className="text-sm text-slate-700 italic">“{quoteData.quote}”</p>
          <footer className="text-xs text-slate-500 font-medium">
            — {quoteData.author}
          </footer>
        </blockquote>
      )}
    </div>
  )
}