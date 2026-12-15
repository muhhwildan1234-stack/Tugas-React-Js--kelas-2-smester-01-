import { useState } from 'react'

const emptyForm = {
  id: '',
  title: '',
  category: 'Kesehatan',
  dailyTarget: 1,
  dailyDone: 0,
  weeklyTarget: 7,
  weeklyDone: 0,
  monthlyTarget: 30,
  monthlyDone: 0,
  notes: '',
}

export default function ManagePage({
  habits = [],
  onAdd,
  onUpdate,
  onDelete,
  theme = 'dark',
}) {
  const isDark = theme === 'dark'
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    const numericFields = [
      'dailyTarget',
      'dailyDone',
      'weeklyTarget',
      'weeklyDone',
      'monthlyTarget',
      'monthlyDone',
    ]

    setForm((prev) => ({
      ...prev,
      [name]: numericFields.includes(name) ? Number(value) : value,
    }))
  }

  function startEdit(habit) {
    setEditingId(habit.id)
    setForm({ ...habit })
    setErrorMsg('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function resetForm() {
    setEditingId(null)
    setForm(emptyForm)
    setErrorMsg('')
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (!form.title.trim()) {
      setErrorMsg('Nama kebiasaan wajib diisi.')
      return
    }
    if (form.dailyTarget < 1 || form.weeklyTarget < 1 || form.monthlyTarget < 1) {
      setErrorMsg('Target harian, mingguan, dan bulanan minimal 1.')
      return
    }
    if (form.dailyDone < 0 || form.weeklyDone < 0 || form.monthlyDone < 0) {
      setErrorMsg('Capaian progres tidak boleh bernilai negatif.')
      return
    }

    const cleanData = {
      ...form,
      title: form.title.trim(),
      dailyDone: Math.min(form.dailyDone, form.dailyTarget),
      weeklyDone: Math.min(form.weeklyDone, form.weeklyTarget),
      monthlyDone: Math.min(form.monthlyDone, form.monthlyTarget),
    }

    if (editingId) {
      onUpdate(cleanData)
    } else {
      onAdd(cleanData)
    }

    resetForm()
  }

  function handleRemove(habit) {
    const confirmed = window.confirm(`Hapus kebiasaan "${habit.title}"?`)
    if (confirmed) {
      onDelete(habit.id)
      if (editingId === habit.id) {
        resetForm()
      }
    }
  }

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
        <span
          className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-full text-white"
          style={{ backgroundColor: '#6B0F1A' }}
        >
          Studio Kebiasaan
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mt-2.5">
          Kelola Kebiasaan
        </h1>
        <p className={`text-sm mt-1 ${mutedClass}`}>
          Tambah kebiasaan baru atau perbarui target harian, mingguan, dan bulanan dalam satu formulir terpadu.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className={`p-6 sm:p-7 rounded-3xl border shadow-sm space-y-5 ${surfaceClass}`}
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold tracking-tight">
            {editingId ? 'Edit Kebiasaan' : 'Tambah Kebiasaan Baru'}
          </h2>
          {editingId && (
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full text-white"
              style={{ backgroundColor: '#6B0F1A' }}
            >
              Mode Edit
            </span>
          )}
        </div>

        {errorMsg && (
          <div
            className={`p-3.5 rounded-2xl border text-sm font-medium ${
              isDark
                ? 'bg-[#6B0F1A]/20 border-[#6B0F1A]/50 text-rose-200'
                : 'bg-rose-50 border-[#6B0F1A]/30 text-[#6B0F1A]'
            }`}
          >
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
              Nama Kebiasaan *
            </label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Contoh: Membaca buku 20 menit"
              className={`w-full border rounded-2xl px-4 py-2.5 text-sm focus:outline-none transition ${inputClass}`}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
              Kategori
            </label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className={`w-full border rounded-2xl px-4 py-2.5 text-sm focus:outline-none transition cursor-pointer ${inputClass}`}
            >
              <option value="Kesehatan">Kesehatan</option>
              <option value="Belajar">Belajar</option>
              <option value="Ibadah">Ibadah</option>
              <option value="Produktivitas">Produktivitas</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { label: 'Target Harian', name: 'dailyTarget', min: 1 },
            { label: 'Capaian Harian', name: 'dailyDone', min: 0 },
            { label: 'Target Mingguan', name: 'weeklyTarget', min: 1 },
            { label: 'Capaian Mingguan', name: 'weeklyDone', min: 0 },
            { label: 'Target Bulanan', name: 'monthlyTarget', min: 1 },
            { label: 'Capaian Bulanan', name: 'monthlyDone', min: 0 },
          ].map((field) => (
            <div key={field.name}>
              <label className={`block text-xs font-medium mb-1.5 ${mutedClass}`}>
                {field.label}
              </label>
              <input
                type="number"
                name={field.name}
                min={field.min}
                value={form[field.name]}
                onChange={handleChange}
                className={`w-full border rounded-2xl px-3.5 py-2 text-sm focus:outline-none transition ${inputClass}`}
              />
            </div>
          ))}
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
            Catatan
          </label>
          <input
            type="text"
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Catatan singkat atau waktu terbaik melakukannya"
            className={`w-full border rounded-2xl px-4 py-2.5 text-sm focus:outline-none transition ${inputClass}`}
          />
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-2xl text-white text-sm font-semibold shadow-sm transition hover:opacity-90 cursor-pointer"
            style={{ backgroundColor: '#6B0F1A' }}
          >
            {editingId ? 'Simpan Perubahan' : 'Tambah Kebiasaan'}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className={`px-4 py-2.5 rounded-2xl border text-sm font-medium transition cursor-pointer ${
                isDark
                  ? 'border-zinc-700 text-zinc-300 hover:bg-zinc-800'
                  : 'border-zinc-300 text-zinc-700 hover:bg-stone-100'
              }`}
            >
              Batal Edit
            </button>
          )}
        </div>
      </form>

      <div className={`rounded-3xl border shadow-sm overflow-hidden ${surfaceClass}`}>
        <div
          className={`px-6 py-4 border-b text-xs font-semibold uppercase tracking-wider ${
            isDark ? 'border-zinc-800 text-zinc-400' : 'border-zinc-200/80 text-zinc-500'
          }`}
        >
          Daftar Kebiasaan Tersimpan ({habits.length})
        </div>

        <div className={`divide-y ${isDark ? 'divide-zinc-800' : 'divide-zinc-200/80'}`}>
          {habits.map((habit) => (
            <div
              key={habit.id}
              className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-base">{habit.title}</span>
                  <span
                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                      isDark
                        ? 'border-zinc-700 bg-zinc-800 text-zinc-300'
                        : 'border-zinc-300 bg-stone-100 text-zinc-700'
                    }`}
                  >
                    {habit.category}
                  </span>
                </div>
                <div className={`text-xs ${mutedClass}`}>
                  Harian {habit.dailyDone}/{habit.dailyTarget} • Mingguan{' '}
                  {habit.weeklyDone}/{habit.weeklyTarget} • Bulanan {habit.monthlyDone}/
                  {habit.monthlyTarget}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(habit)}
                  className={`px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                    isDark
                      ? 'border-zinc-700 bg-zinc-800 text-zinc-200 hover:border-zinc-500'
                      : 'border-zinc-300 bg-stone-100 text-zinc-800 hover:bg-stone-200/70'
                  }`}
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(habit)}
                  className={`px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                    isDark
                      ? 'border-[#6B0F1A]/50 bg-[#6B0F1A]/15 text-rose-200 hover:bg-[#6B0F1A]/30'
                      : 'border-[#6B0F1A]/30 bg-[#6B0F1A]/10 text-[#6B0F1A] hover:bg-[#6B0F1A]/20'
                  }`}
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}