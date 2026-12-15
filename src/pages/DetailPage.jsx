import { Link, useParams } from 'react-router-dom'

function TargetCard({
  title,
  done,
  target,
  onIncrement,
  isDark,
  accentMaroon = false,
}) {
  const safeTarget = Math.max(1, Number(target) || 1)
  const safeDone = Math.max(0, Number(done) || 0)
  const pct = Math.min(100, Math.round((safeDone / safeTarget) * 100))
  const isCompleted = safeDone >= safeTarget

  const subCardClass = isDark
    ? 'bg-zinc-950/75 border-zinc-800 text-zinc-100'
    : 'bg-stone-50 border-zinc-200/90 text-zinc-900'

  const mutedClass = isDark ? 'text-zinc-400' : 'text-zinc-500'
  const trackClass = isDark ? 'bg-zinc-800' : 'bg-zinc-200'

  return (
    <div className={`p-5 rounded-2xl border flex flex-col justify-between gap-4 ${subCardClass}`}>
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-[11px] font-semibold uppercase tracking-wider ${mutedClass}`}>
            {title}
          </span>
          <span
            className="text-xs font-bold"
            style={{
              color: accentMaroon ? (isDark ? '#fda4af' : '#6B0F1A') : undefined,
            }}
          >
            {pct}%
          </span>
        </div>

        <div className="text-2xl sm:text-3xl font-bold tracking-tight">
          {safeDone}{' '}
          <span className={`text-sm font-medium ${mutedClass}`}>/ {safeTarget}</span>
        </div>

        <div className={`w-full h-2 rounded-full overflow-hidden ${trackClass}`}>
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${pct}%`,
              backgroundColor: accentMaroon
                ? '#6B0F1A'
                : isDark
                ? '#d4d4d8'
                : '#27272a',
            }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onIncrement}
        disabled={isCompleted}
        className={`w-full min-h-10 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
          accentMaroon
            ? 'text-white hover:opacity-90'
            : isDark
            ? 'bg-zinc-800 text-zinc-100 border border-zinc-700 hover:border-[#6B0F1A]'
            : 'bg-zinc-900 text-white hover:bg-zinc-800'
        }`}
        style={accentMaroon ? { backgroundColor: '#6B0F1A' } : undefined}
      >
        {isCompleted ? 'Target Tercapai' : `+1 ${title}`}
      </button>
    </div>
  )
}

export default function DetailPage({ habits = [], onUpdate, theme = 'dark' }) {
  const { id } = useParams()
  const isDark = theme === 'dark'
  const habit = habits.find((item) => item.id === id)

  const surfaceClass = isDark
    ? 'bg-zinc-900/90 border-zinc-800 text-zinc-100'
    : 'bg-white border-zinc-200/90 text-zinc-900'

  const mutedClass = isDark ? 'text-zinc-400' : 'text-zinc-600'

  if (!habit) {
    return (
      <section className={`p-6 sm:p-8 rounded-3xl border shadow-sm space-y-4 ${surfaceClass}`}>
        <span
          className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-full text-white"
          style={{ backgroundColor: '#6B0F1A' }}
        >
          Detail Kebiasaan
        </span>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
          Kebiasaan Tidak Ditemukan
        </h1>
        <p className={`text-sm ${mutedClass}`}>
          Data dengan ID <span className="font-mono font-semibold">{id}</span> tidak tersedia atau sudah dihapus.
        </p>
        <Link
          to="/explore"
          className="inline-block text-sm font-semibold transition hover:opacity-80"
          style={{ color: isDark ? '#fda4af' : '#6B0F1A' }}
        >
          ← Kembali ke Jelajah Kebiasaan
        </Link>
      </section>
    )
  }

  function incrementProgress(fieldDone, fieldTarget) {
    if (!onUpdate) return
    const nextValue = Math.min(habit[fieldTarget], habit[fieldDone] + 1)
    onUpdate({
      ...habit,
      [fieldDone]: nextValue,
    })
  }

  return (
    <section className={`p-5 sm:p-8 rounded-3xl border shadow-sm space-y-6 ${surfaceClass}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className={`text-xs font-semibold px-3.5 py-1 rounded-full border ${
            isDark
              ? 'border-[#6B0F1A]/50 bg-[#6B0F1A]/15 text-rose-200'
              : 'border-[#6B0F1A]/25 bg-[#6B0F1A]/10 text-[#6B0F1A]'
          }`}
        >
          {habit.category}
        </span>

        <Link
          to="/explore"
          className="text-xs sm:text-sm font-semibold transition hover:opacity-80"
          style={{ color: isDark ? '#fda4af' : '#6B0F1A' }}
        >
          ← Kembali ke daftar
        </Link>
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
          {habit.title}
        </h1>
        <p className={`text-sm sm:text-base leading-relaxed ${mutedClass}`}>
          {habit.notes || 'Tidak ada catatan tambahan.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <TargetCard
          title="Progres Harian"
          done={habit.dailyDone}
          target={habit.dailyTarget}
          onIncrement={() => incrementProgress('dailyDone', 'dailyTarget')}
          isDark={isDark}
          accentMaroon
        />

        <TargetCard
          title="Progres Mingguan"
          done={habit.weeklyDone}
          target={habit.weeklyTarget}
          onIncrement={() => incrementProgress('weeklyDone', 'weeklyTarget')}
          isDark={isDark}
        />

        <TargetCard
          title="Progres Bulanan"
          done={habit.monthlyDone}
          target={habit.monthlyTarget}
          onIncrement={() => incrementProgress('monthlyDone', 'monthlyTarget')}
          isDark={isDark}
        />
      </div>
    </section>
  )
}