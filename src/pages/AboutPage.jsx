import { Link } from 'react-router-dom'

const pillars = [
  {
    code: '01',
    title: 'Ritme Tiga Lapisan Waktu',
    desc: 'Setiap kebiasaan dipantau lewat target harian, mingguan, dan bulanan agar langkah kecil hari ini tetap terhubung ke konsistensi jangka panjang.',
  },
  {
    code: '02',
    title: 'Persisten di Browser',
    desc: 'Perubahan data, mode siang/malam, serta latar belakang pembuka tersimpan otomatis di localStorage sehingga tetap terjaga saat halaman dimuat ulang.',
  },
  {
    code: '03',
    title: 'Visual Tenang & Terukur',
    desc: 'Memadukan permukaan monokrom bersih dengan aksen merah tua (#6B0F1A) serta grafik Chart.js yang merespons setiap pembaruan progres.',
  },
]

const stackItems = [
  'React + Vite',
  'Tailwind CSS',
  'React Router DOM',
  'Chart.js',
  'localStorage Hook',
  'fetch() API',
]

export default function AboutPage({ theme = 'dark' }) {
  const isDark = theme === 'dark'

  const surfaceClass = isDark
    ? 'bg-zinc-900/90 border-zinc-800 text-zinc-100'
    : 'bg-white border-zinc-200/90 text-zinc-900'

  const mutedClass = isDark ? 'text-zinc-400' : 'text-zinc-600'

  return (
    <section className="space-y-6">
      {/* Banner Editorial */}
      <div
        className="rounded-3xl p-6 sm:p-9 text-white shadow-lg border border-white/10"
        style={{
          backgroundImage:
            'linear-gradient(135deg, #18181b 0%, #380b12 58%, #6B0F1A 100%)',
        }}
      >
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-white/15">
          Tentang HabitFlow
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight mt-3 max-w-2xl">
          Dirancang untuk membangun konsistensi tanpa kebisingan visual.
        </h1>
        <p className="text-sm sm:text-base text-zinc-200/90 mt-2.5 max-w-2xl leading-relaxed">
          HabitFlow adalah aplikasi pelacak kebiasaan berbasis web yang menggabungkan struktur editorial monokrom, aksen merah tua (#6B0F1A), serta pelacakan target harian, mingguan, dan bulanan.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/manage"
            className="px-4 py-2 rounded-2xl bg-white text-zinc-950 text-xs sm:text-sm font-semibold hover:bg-zinc-100 transition"
          >
            Mulai Kelola Kebiasaan
          </Link>
          <Link
            to="/explore"
            className="px-4 py-2 rounded-2xl bg-white/10 border border-white/20 text-white text-xs sm:text-sm font-semibold hover:bg-white/15 transition"
          >
            Jelajah Progres
          </Link>
        </div>
      </div>

      {/* 3 Pilar Utama */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {pillars.map((item) => (
          <div
            key={item.code}
            className={`p-6 rounded-3xl border shadow-sm space-y-2.5 ${surfaceClass}`}
          >
            <div
              className="text-xs font-bold tracking-widest uppercase"
              style={{ color: isDark ? '#fda4af' : '#6B0F1A' }}
            >
              Pilar {item.code}
            </div>
            <h2 className="text-lg font-bold tracking-tight">{item.title}</h2>
            <p className={`text-sm leading-relaxed ${mutedClass}`}>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Ringkasan Arsitektur & Pembuat */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`p-6 rounded-3xl border shadow-sm space-y-4 ${surfaceClass}`}>
          <h2 className="text-lg font-bold tracking-tight">Susunan Teknologi</h2>
          <p className={`text-sm ${mutedClass}`}>
            Dibangun dengan komponen modular agar mudah dirawat, diperluas, dan diuji di peramban modern.
          </p>
          <div className="flex flex-wrap gap-2">
            {stackItems.map((tech) => (
              <span
                key={tech}
                className={`px-3 py-1.5 rounded-2xl text-xs font-semibold border ${
                  isDark
                    ? 'bg-zinc-950/70 border-zinc-700 text-zinc-200'
                    : 'bg-stone-100 border-zinc-300 text-zinc-800'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className={`p-6 rounded-3xl border shadow-sm space-y-3 ${surfaceClass}`}>
          <h2 className="text-lg font-bold tracking-tight">Informasi Pembuat</h2>
          <p className={`text-sm leading-relaxed ${mutedClass}`}>
            Dikembangkan sebagai proyek Tugas Akhir React Vibe Coding dengan fokus pada keterbacaan antarmuka, validasi formulir, persistensi data lokal, dan pengalaman visual yang konsisten.
          </p>
          <div
            className={`pt-3 border-t text-xs font-medium ${
              isDark ? 'border-zinc-800 text-zinc-400' : 'border-zinc-200 text-zinc-500'
            }`}
          >
            Status Proyek: Siap digunakan &amp; ditinjau • Tanpa paparan data sensitif
          </div>
        </div>
      </div>
    </section>
  )
}