import { useState } from 'react'
import { Link } from 'react-router-dom'

const categoryBadges = {
  Kesehatan: 'border-[#6B0F1A]/40 bg-[#6B0F1A]/15 text-rose-200',
  Belajar: 'border-zinc-500/40 bg-zinc-700/40 text-zinc-200',
  Ibadah: 'border-rose-800/50 bg-rose-950/50 text-rose-200',
  Produktivitas: 'border-zinc-400/40 bg-zinc-600/30 text-zinc-200',
}

const categoryBadgesLight = {
  Kesehatan: 'border-[#6B0F1A]/25 bg-[#6B0F1A]/10 text-[#6B0F1A]',
  Belajar: 'border-zinc-300 bg-zinc-100 text-zinc-800',
  Ibadah: 'border-[#6B0F1A]/20 bg-rose-50 text-[#6B0F1A]',
  Produktivitas: 'border-zinc-300 bg-stone-200/70 text-zinc-800',
}

function ProgressBar({ label, done, target, isDark, accentMaroon = false }) {
  const pct = Math.min(100, Math.round((done / Math.max(1, target)) * 100))
  const trackClass = isDark ? 'bg-zinc-800' : 'bg-zinc-200/90'
  const fillStyle = accentMaroon
    ? { width: `${pct}%`, backgroundColor: '#6B0F1A' }
    : {
        width: `${pct}%`,
        backgroundColor: isDark ? '#d4d4d8' : '#27272a',
      }

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className={isDark ? 'text-zinc-400 font-medium' : 'text-zinc-600 font-medium'}>
          {label}
        </span>
        <span className="font-semibold">
          {done}/{target} ({pct}%)
        </span>
      </div>
      <div className={`w-full h-2 rounded-full overflow-hidden ${trackClass}`}>
        <div
          className="h-full rounded-full transition-all duration-300"
          style={fillStyle}
        />
      </div>
    </div>
  )
}

export default function ExplorePage({ habits = [], theme = 'dark' }) {
  const isDark = theme === 'dark'
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Semua')
  const [statusFilter, setStatusFilter] = useState('Semua')

  const categories = ['Semua', ...new Set(habits.map((h) => h.category))]

  const filteredHabits = habits.filter((habit) => {
    const matchSearch =
      habit.title.toLowerCase().includes(search.toLowerCase()) ||
      habit.category.toLowerCase().includes(search.toLowerCase())

    const matchCategory = category === 'Semua' || habit.category === category

    const isDailyCompleted = habit.dailyDone >= habit.dailyTarget
    const matchStatus =
      statusFilter === 'Semua' ||
      (statusFilter === 'Tercapai' && isDailyCompleted) ||
      (statusFilter === 'Berjalan' && !isDailyCompleted)

    return matchSearch && matchCategory && matchStatus
  })

  const surfaceClass = isDark
    ? 'bg-zinc-900/90 border-zinc-800 text-zinc-100'
    : 'bg-white border-zinc-200/90 text-zinc-900'

  const inputClass = isDark
    ? 'bg-zinc-950/80 border-zinc-700 text-zinc-100 placeholder:text-zinc-500 focus:border-[#6B0F1A]'
    : 'bg-stone-50 border-zinc-300 text-zinc-900 placeholder:text-zinc-400 focus:border-[#6B0F1A]'

  const mutedClass = isDark ? 'text-zinc-400' : 'text-zinc-500'

  return (
    <section className="space-y-6">
      <div className={`p-6 sm:p-7 rounded-3xl border shadow-sm ${surfaceClass}`}>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span
              className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-full text-white"
              style={{ backgroundColor: '#6B0F1A' }}
            >
              Direktori Kebiasaan
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-2.5">
              Jelajah Kebiasaan
            </h1>
            <p className={`text-sm mt-1 ${mutedClass}`}>
              Saring kebiasaan berdasarkan kata kunci, kategori, atau status target harian.
            </p>
          </div>
          <span className={`text-xs font-medium ${mutedClass}`}>
            Menampilkan {filteredHabits.length} dari {habits.length} kebiasaan
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama atau kategori..."
            className={`w-full border rounded-2xl px-4 py-2.5 text-sm focus:outline-none transition ${inputClass}`}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`w-full border rounded-2xl px-4 py-2.5 text-sm focus:outline-none transition cursor-pointer ${inputClass}`}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                Kategori: {cat}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={`w-full border rounded-2xl px-4 py-2.5 text-sm focus:outline-none transition cursor-pointer ${inputClass}`}
          >
            <option value="Semua">Status Harian: Semua</option>
            <option value="Tercapai">Target Harian Tercapai</option>
            <option value="Berjalan">Masih Berjalan</option>
          </select>
        </div>
      </div>

      {filteredHabits.length === 0 ? (
        <div
          className={`p-10 rounded-3xl border border-dashed text-center space-y-2 ${
            isDark ? 'bg-zinc-900/60 border-zinc-700' : 'bg-white border-zinc-300'
          }`}
        >
          <div className="text-base font-bold">Kebiasaan tidak ditemukan</div>
          <p className={`text-sm ${mutedClass}`}>
            Coba ubah kata kunci pencarian atau pilih filter lain.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredHabits.map((habit) => {
            const badgeClass = isDark
              ? categoryBadges[habit.category] ||
                'border-zinc-700 bg-zinc-800 text-zinc-200'
              : categoryBadgesLight[habit.category] ||
                'border-zinc-300 bg-zinc-100 text-zinc-800'

            const isDoneToday = habit.dailyDone >= habit.dailyTarget

            return (
              <div
                key={habit.id}
                className={`p-6 rounded-3xl border shadow-sm hover:shadow-md transition flex flex-col justify-between gap-5 ${surfaceClass}`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full border ${badgeClass}`}
                    >
                      {habit.category}
                    </span>

                    <span
                      className={`text-xs font-semibold px-3 py-1 rounded-full border ${
                        isDoneToday
                          ? isDark
                            ? 'border-[#6B0F1A]/60 bg-[#6B0F1A]/20 text-rose-200'
                            : 'border-[#6B0F1A]/30 bg-[#6B0F1A]/10 text-[#6B0F1A]'
                          : isDark
                          ? 'border-zinc-700 bg-zinc-800/80 text-zinc-400'
                          : 'border-zinc-200 bg-stone-100 text-zinc-600'
                      }`}
                    >
                      {isDoneToday ? 'Harian Tercapai' : 'Berjalan'}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold tracking-tight">
                    {habit.title}
                  </h2>

                  <div className="space-y-3 pt-1">
                    <ProgressBar
                      label="Target Harian"
                      done={habit.dailyDone}
                      target={habit.dailyTarget}
                      isDark={isDark}
                      accentMaroon
                    />
                    <ProgressBar
                      label="Target Mingguan"
                      done={habit.weeklyDone}
                      target={habit.weeklyTarget}
                      isDark={isDark}
                    />
                    <ProgressBar
                      label="Target Bulanan"
                      done={habit.monthlyDone}
                      target={habit.monthlyTarget}
                      isDark={isDark}
                    />
                  </div>
                </div>

                <div
                  className={`pt-3.5 border-t flex items-center justify-between gap-3 ${
                    isDark ? 'border-zinc-800' : 'border-zinc-200/80'
                  }`}
                >
                  <span className={`text-xs truncate max-w-[65%] ${mutedClass}`}>
                    {habit.notes || 'Siap diperbarui di halaman detail'}
                  </span>
                  <Link
                    to={`/explore/${habit.id}`}
                    className="text-xs sm:text-sm font-semibold transition hover:opacity-80"
                    style={{ color: isDark ? '#fda4af' : '#6B0F1A' }}
                  >
                    Lihat Detail →
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}