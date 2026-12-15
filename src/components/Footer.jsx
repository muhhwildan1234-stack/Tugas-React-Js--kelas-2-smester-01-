export default function Footer({ theme = 'dark' }) {
  const isDark = theme === 'dark'

  return (
    <footer className="max-w-6xl mx-auto px-3.5 sm:px-6 pb-8">
      <div
        className={`rounded-2xl px-4 sm:px-6 py-4 border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs transition-colors ${
          isDark
            ? 'bg-zinc-900/80 border-zinc-800 text-zinc-400'
            : 'bg-white/90 border-zinc-200/90 text-zinc-600'
        }`}
      >
        <p className="text-center sm:text-left font-medium">
          Copyright © 2026 Muhammad Wildan Maulana
        </p>

        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: '#6B0F1A' }}
          />
          <span>HabitFlow • Editorial Monokrom &amp; Merah Tua</span>
        </div>
      </div>
    </footer>
  )
}