import OpeningHero from "../components/OpeningHero";
import HabitProgressChart from "../components/HabitProgressChart";
import HabitInspirationApi from "../components/HabitInspirationApi";

export default function DashboardPage({
  habits = [],
  theme = "dark",
  bgConfig,
  onChangeBg,
}) {
  const isDark = theme === "dark";
  const totalHabits = habits.length;

  const dailyCompletedCount = habits.filter(
    (item) => Number(item.dailyDone) >= Number(item.dailyTarget),
  ).length;

  const avgMonthlyPct =
    totalHabits === 0
      ? 0
      : Math.round(
          habits.reduce((acc, item) => {
            const target = Math.max(1, Number(item.monthlyTarget) || 1);
            const done = Math.max(0, Number(item.monthlyDone) || 0);
            return acc + Math.min(100, Math.round((done / target) * 100));
          }, 0) / totalHabits,
        );

  const dailyPct =
    totalHabits === 0
      ? 0
      : Math.round((dailyCompletedCount / totalHabits) * 100);

  const cardClass = isDark
    ? "bg-zinc-900/90 border-zinc-800 text-zinc-100"
    : "bg-white border-zinc-200/90 text-zinc-900";

  const mutedClass = isDark ? "text-zinc-400" : "text-zinc-500";
  const trackClass = isDark ? "bg-zinc-800" : "bg-zinc-200/80";

  return (
    <div className="space-y-8">
      <OpeningHero bgConfig={bgConfig} onChangeBg={onChangeBg} />

      <section className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className={`p-6 rounded-3xl border shadow-sm ${cardClass}`}>
            <div
              className={`text-xs font-semibold uppercase tracking-wider ${mutedClass}`}
            >
              Total Kebiasaan
            </div>
            <div className="text-3xl font-bold mt-2">{totalHabits}</div>
            <p className={`text-xs mt-1 ${mutedClass}`}>Item aktif tersimpan</p>
          </div>

          <div className={`p-6 rounded-3xl border shadow-sm ${cardClass}`}>
            <div className="flex items-center justify-between">
              <span
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: isDark ? "#e11d48" : "#6B0F1A" }}
              >
                Target Harian Tercapai
              </span>
              <span className="text-xs font-semibold">{dailyPct}%</span>
            </div>
            <div className="text-3xl font-bold mt-2">
              {dailyCompletedCount}{" "}
              <span className={`text-base font-normal ${mutedClass}`}>
                / {totalHabits}
              </span>
            </div>
            <div
              className={`w-full h-2 rounded-full overflow-hidden mt-3 ${trackClass}`}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${dailyPct}%`, backgroundColor: "#6B0F1A" }}
              />
            </div>
          </div>

          <div className={`p-6 rounded-3xl border shadow-sm ${cardClass}`}>
            <div className="flex items-center justify-between">
              <span
                className={`text-xs font-semibold uppercase tracking-wider ${mutedClass}`}
              >
                Rata-rata Bulanan
              </span>
              <span className="text-xs font-semibold">{avgMonthlyPct}%</span>
            </div>
            <div className="text-3xl font-bold mt-2">{avgMonthlyPct}%</div>
            <div
              className={`w-full h-2 rounded-full overflow-hidden mt-3 ${trackClass}`}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${avgMonthlyPct}%`,
                  backgroundColor: isDark ? "#d4d4d8" : "#27272a",
                }}
              />
            </div>
          </div>
        </div>

        <HabitProgressChart habits={habits} theme={theme} />

        <HabitInspirationApi theme={theme} />
      </section>
    </div>
  );
}
