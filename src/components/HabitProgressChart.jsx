import { useEffect, useRef } from 'react'
import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js'

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
)

function averagePercent(habits, doneKey, targetKey) {
  if (!habits.length) return 0
  const totalPct = habits.reduce((sum, item) => {
    const target = Math.max(1, Number(item[targetKey]) || 1)
    const done = Math.max(0, Number(item[doneKey]) || 0)
    const pct = Math.min(100, Math.round((done / target) * 100))
    return sum + pct
  }, 0)
  return Math.round(totalPct / habits.length)
}

export default function HabitProgressChart({ habits = [], theme = 'dark' }) {
  const canvasRef = useRef(null)
  const chartInstanceRef = useRef(null)
  const isDark = theme === 'dark'

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const dailyAvg = averagePercent(habits, 'dailyDone', 'dailyTarget')
    const weeklyAvg = averagePercent(habits, 'weeklyDone', 'weeklyTarget')
    const monthlyAvg = averagePercent(habits, 'monthlyDone', 'monthlyTarget')

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy()
    }

    const tickColor = isDark ? '#a1a1aa' : '#52525b'
    const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(24,24,27,0.08)'

    chartInstanceRef.current = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ['Target Harian (%)', 'Target Mingguan (%)', 'Target Bulanan (%)'],
        datasets: [
          {
            label: 'Capaian (%)',
            data: [dailyAvg, weeklyAvg, monthlyAvg],
            backgroundColor: [
              '#6B0F1A',
              isDark ? '#71717a' : '#3f3f46',
              '#991b2b',
            ],
            borderColor: [
              '#6B0F1A',
              isDark ? '#a1a1aa' : '#27272a',
              '#991b2b',
            ],
            borderWidth: 1,
            borderRadius: 10,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            ticks: { color: tickColor },
            grid: { display: false },
          },
          y: {
            beginAtZero: true,
            max: 100,
            ticks: {
              color: tickColor,
              callback: (val) => `${val}%`,
            },
            grid: { color: gridColor },
          },
        },
        plugins: {
          legend: { display: false },
        },
      },
    })

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy()
      }
    }
  }, [habits, isDark])

  return (
    <div
      className={`p-6 rounded-3xl border shadow-sm space-y-4 ${
        isDark
          ? 'bg-zinc-900/90 border-zinc-800'
          : 'bg-white border-zinc-200/90'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
        <h2 className="text-lg font-bold tracking-tight">
          Grafik Capaian Target
        </h2>
        <span
          className={`text-xs ${
            isDark ? 'text-zinc-400' : 'text-zinc-500'
          }`}
        >
          Harian • Mingguan • Bulanan
        </span>
      </div>
      <div className="h-64 w-full">
        <canvas ref={canvasRef} />
      </div>
    </div>
  )
}
