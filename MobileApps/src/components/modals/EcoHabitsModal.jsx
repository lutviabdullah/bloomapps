export default function EcoHabitsModal({ ecoHabits, onToggleHabit, onClose }) {
  const totalCo2 = ecoHabits
    .filter((e) => e.done)
    .reduce((sum, e) => sum + e.co2, 0)
    .toFixed(1);

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-display text-lg font-bold">🌍 Eco-Care Habits</h3>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-matcha-100 dark:bg-twilight-soft font-bold text-xs"
        >
          ✕
        </button>
      </div>
      <p className="text-xs font-semibold text-cocoaSoft dark:text-twilight-muted mb-3">
        Kindness to yourself &amp; the Earth today:{' '}
        <strong className="text-matcha-500 dark:text-matcha-300">{totalCo2} kg CO₂ saved</strong>
      </p>

      <div className="space-y-2.5 mb-4">
        {ecoHabits.map((eh) => (
          <button
            key={eh.id}
            type="button"
            onClick={() => onToggleHabit(eh.id)}
            className={`squish-btn w-full text-left p-3 rounded-2xl border-2 flex items-center gap-3 transition ${
              eh.done
                ? 'bg-matcha-100 dark:bg-matcha-400/25 border-matcha-400'
                : 'bg-white dark:bg-twilight-bg border-matcha-200/70 dark:border-twilight-border'
            }`}
          >
            <span className="text-xl">{eh.icon}</span>
            <div className="flex-1">
              <div className="font-display text-xs font-bold">{eh.label}</div>
              <div className="text-[10.5px] font-bold text-matcha-500 dark:text-matcha-300">
                Saves ~{eh.co2} kg CO₂
              </div>
            </div>
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                eh.done ? 'bg-matcha-400 text-white' : 'border-2 border-matcha-300'
              }`}
            >
              {eh.done ? '✓' : ''}
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="squish-btn w-full py-3 rounded-full bg-matcha-400 border-b-4 border-matcha-500 text-white font-display text-xs font-bold"
      >
        Back to Garden 🌱
      </button>
    </div>
  );
}
