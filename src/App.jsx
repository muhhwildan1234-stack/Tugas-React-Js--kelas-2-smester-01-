import { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { useLocalStorage } from './hooks/useLocalStorage'
import { initialHabits } from './data/initialHabits'
import DashboardPage from './pages/DashboardPage'
import ExplorePage from './pages/ExplorePage'
import DetailPage from './pages/DetailPage'
import ManagePage from './pages/ManagePage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'

export const BACKGROUND_PRESETS = [
  {
    id: 'crimson-editorial',
    label: 'Merah Tua Editorial',
    css: 'linear-gradient(135deg, #18181b 0%, #3b0a12 52%, #6B0F1A 100%)',
  },
  {
    id: 'velvet-nocturne',
    label: 'Velvet Monokrom Gelap',
    css: 'linear-gradient(145deg, #09090b 0%, #27272a 55%, #4c0b13 100%)',
  },
  {
    id: 'rosewood-mist',
    label: 'Rosewood Lembut',
    css: 'linear-gradient(135deg, #27272a 0%, #52131c 58%, #881322 100%)',
  },
]

export default function App() {
  const [habits, setHabits] = useLocalStorage('habitflow_habits_v1', initialHabits)
  const [theme, setTheme] = useLocalStorage('habitflow_theme_v1', 'dark')
  const [bgConfig, setBgConfig] = useLocalStorage('habitflow_bg_v1', {
    type: 'preset',
    value: BACKGROUND_PRESETS[0].css,
    presetId: BACKGROUND_PRESETS[0].id,
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  function handleAddHabit(newHabit) {
    const habitWithId = {
      ...newHabit,
      id: `habit-${Date.now()}`,
    }
    setHabits((prev) => [habitWithId, ...prev])
  }

  function handleUpdateHabit(updatedHabit) {
    setHabits((prev) =>
      prev.map((item) => (item.id === updatedHabit.id ? updatedHabit : item))
    )
  }

  function handleDeleteHabit(id) {
    setHabits((prev) => prev.filter((item) => item.id !== id))
  }

  const isDark = theme === 'dark'

  return (
    <BrowserRouter>
      <div
        className={`min-h-screen flex flex-col justify-between transition-colors duration-300 overflow-x-hidden ${
          isDark
            ? 'bg-zinc-950 text-zinc-100'
            : 'bg-stone-100 text-zinc-900'
        }`}
      >
        <div>
          <Navbar
            theme={theme}
            onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          />

          <main className="max-w-6xl mx-auto px-3.5 sm:px-6 pt-28 sm:pt-24 pb-10">
            <Routes>
              <Route
                path="/"
                element={
                  <DashboardPage
                    habits={habits}
                    theme={theme}
                    bgConfig={bgConfig}
                    onChangeBg={setBgConfig}
                  />
                }
              />
              <Route path="/explore" element={<ExplorePage habits={habits} theme={theme} />} />
              <Route
                path="/explore/:id"
                element={
                  <DetailPage habits={habits} onUpdate={handleUpdateHabit} theme={theme} />
                }
              />
              <Route
                path="/manage"
                element={
                  <ManagePage
                    habits={habits}
                    onAdd={handleAddHabit}
                    onUpdate={handleUpdateHabit}
                    onDelete={handleDeleteHabit}
                    theme={theme}
                  />
                }
              />
              <Route path="/about" element={<AboutPage theme={theme} />} />
              <Route path="*" element={<NotFoundPage theme={theme} />} />
            </Routes>
          </main>
        </div>

        <Footer theme={theme} />
      </div>
    </BrowserRouter>
  )
}