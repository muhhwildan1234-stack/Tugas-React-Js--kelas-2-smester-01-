import { NavLink } from 'react-router-dom'

const menus = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/explore', label: 'Explore', end: false },
  { to: '/manage', label: 'Kelola', end: false },
  { to: '/about', label: 'About', end: false },
]

export default function Navbar({ theme = 'dark', onToggleTheme }) {
  const isDark = theme === 'dark'

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-30 px-3 sm:px-4">
      <div
        className={`max-w-5xl mx-auto rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 flex items-center justify-between gap-2 backdrop-blur-md border shadow-lg transition-colors ${
          isDark
            ? 'bg-zinc-900/80 border-white/10 text-zinc-100'
            : 'bg-white/85 border-zinc-900/10 text-zinc-900'
        }`}
      >
        <div className="flex items-center gap-2 shrink-0">
          <span
            className="h-8 w-8 rounded-xl flex items-center justify-center text-xs font-bold tracking-wider text-white shadow-sm"
            style={{ backgroundColor: '#6B0F1A' }}
          >
            HF
          </span>
          <div className="hidden xs:block sm:block">
            <div className="text-sm font-bold tracking-tight leading-none">
              HabitFlow
            </div>
            <div
              className={`text-[10px] uppercase tracking-widest mt-0.5 hidden md:block ${
                isDark ? 'text-zinc-400' : 'text-zinc-500'
              }`}
            >
              Editorial Habit
            </div>
          </div>
        </div>

        <nav className="flex items-center gap-1 overflow-x-auto max-w-[56vw] sm:max-w-none py-0.5">
          {menus.map((menu) => (
            <NavLink
              key={menu.to}
              to={menu.to}
              end={menu.end}
              className={({ isActive }) =>
                `relative px-2.5 sm:px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? isDark
                      ? 'text-white bg-white/10'
                      : 'text-[#6B0F1A] bg-[#6B0F1A]/10'
                    : isDark
                    ? 'text-zinc-400 hover:text-white hover:bg-white/5'
                    : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-900/5'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{menu.label}</span>
                  {isActive && (
                    <span
                      className="block h-0.5 rounded-full mt-0.5"
                      style={{ backgroundColor: '#6B0F1A' }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label="Ganti mode siang atau malam"
          className={`shrink-0 px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-semibold border transition cursor-pointer ${
            isDark
              ? 'bg-zinc-800/90 border-zinc-700 text-zinc-200 hover:border-[#6B0F1A]'
              : 'bg-stone-100 border-zinc-300 text-zinc-800 hover:border-[#6B0F1A]'
          }`}
        >
          {isDark ? 'Siang' : 'Malam'}
        </button>
      </div>
    </header>
  )
}