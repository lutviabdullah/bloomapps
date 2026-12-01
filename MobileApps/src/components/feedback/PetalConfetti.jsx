export default function PetalConfetti({ petals }) {
  return (
    <div id="confettiLayer" className="pointer-events-none absolute inset-0 z-50 overflow-hidden">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="confetti-petal"
          style={{
            left: `${petal.left}%`,
            '--drift': `${petal.drift}px`,
            '--spin': `${petal.spin}deg`,
            '--dur': petal.dur,
          }}
        >
          <svg width={petal.size} height={petal.size} viewBox="0 0 20 20" fill="none">
            <path d="M10 1C14 4 17 9 10 19C3 9 6 4 10 1Z" fill={petal.color} />
          </svg>
        </div>
      ))}
    </div>
  );
}
