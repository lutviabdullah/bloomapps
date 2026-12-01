export default function Toast({ message, visible }) {
  return (
    <div
      id="phoneToast"
      role="status"
      aria-live="polite"
      className={`pointer-events-none transition-all duration-300 absolute top-14 left-4 right-4 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-cocoa dark:bg-sakura-400 text-oat dark:text-cocoa font-display text-xs font-semibold shadow-lg ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
      }`}
    >
      <span className="text-sm">🌸</span>
      <span className="truncate">{message}</span>
    </div>
  );
}
