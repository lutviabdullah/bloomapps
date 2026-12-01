const SCREENS = [
  { id: 'onboarding', label: 'Welcome' },
  { id: 'home', label: 'Home' },
  { id: 'therapists', label: 'Care' },
  { id: 'booking', label: 'Booking' },
  { id: 'journal', label: 'Journal' },
];

export default function DesktopHeader({
  activeScreen,
  onNavigate,
  nightMode,
  onToggleNightMode,
  onEnterFullscreen,
}) {
  return (
    <header
      id="desktopShellHeader"
      className="sticky top-0 z-40 w-full backdrop-blur-lg bg-oat/85 dark:bg-twilight-bg/85 border-b-2 border-sakura-200/70 dark:border-twilight-border transition-colors"
    >
      <div className="max-w-5xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: BloomWell Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-sakura-100 dark:bg-twilight-card border-2 border-sakura-300 dark:border-sakura-400/50 flex items-center justify-center shadow-sm">
            <svg className="w-6 h-6" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="9" r="5.5" fill="#FF8FAB" />
              <circle cx="26" cy="14" r="5.5" fill="#FFD6E0" />
              <circle cx="24" cy="23" r="5.5" fill="#FF8FAB" />
              <circle cx="12" cy="23" r="5.5" fill="#FFD6E0" />
              <circle cx="10" cy="14" r="5.5" fill="#FF8FAB" />
              <circle cx="18" cy="17.5" r="6" fill="#FFF2B2" />
              <circle cx="16" cy="17" r="1" fill="#4A3548" />
              <circle cx="20" cy="17" r="1" fill="#4A3548" />
              <path
                d="M16.5 19.3C17.2 20.1 18.8 20.1 19.5 19.3"
                stroke="#4A3548"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-semibold text-base tracking-tight text-cocoa dark:text-twilight-text">
                BloomWell
              </span>
              <span className="font-display text-[10px] font-semibold px-2 py-0.5 rounded-full bg-matcha-100 dark:bg-twilight-soft text-matcha-500 dark:text-matcha-300 border border-matcha-300/60 dark:border-matcha-400/30">
                Wellness App
              </span>
            </div>
            <p className="text-[11px] font-semibold text-cocoaSoft dark:text-twilight-muted">
              Mindful Care &amp; Eco-Habit Companion
            </p>
          </div>
        </div>

        {/* Center: Screen Switcher */}
        <nav aria-label="App Screen Switcher" className="flex items-center gap-1.5 overflow-x-auto phone-scroll py-0.5">
          {SCREENS.map((item) => {
            const active = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={
                  active
                    ? 'font-display px-3.5 py-1.5 rounded-full text-xs font-semibold bg-sakura-400 text-white shadow-sm border-b-2 border-sakura-500 transition-all whitespace-nowrap'
                    : 'font-display px-3.5 py-1.5 rounded-full text-xs font-semibold text-cocoaSoft dark:text-twilight-muted hover:bg-sakura-100 dark:hover:bg-twilight-soft transition-all whitespace-nowrap'
                }
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Controls */}
        <div className="flex items-center gap-2">
          <button
            id="fullscreenToggleBtn"
            type="button"
            title="Expand to Fullscreen App"
            onClick={onEnterFullscreen}
            className="squish-btn flex items-center gap-1 px-3 py-1.5 rounded-full bg-white dark:bg-twilight-card border-2 border-sakura-200 dark:border-twilight-border text-xs font-display font-semibold text-cocoa dark:text-twilight-text shadow-sm"
          >
            <span>📱</span>
            <span className="hidden sm:inline">Full App</span>
          </button>

          <button
            id="themeToggleBtn"
            type="button"
            aria-label="Toggle Day and Cozy Night Mode"
            onClick={onToggleNightMode}
            className="squish-btn flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-butter-200 dark:bg-lavender-500/30 border-2 border-butter-300 dark:border-lavender-400/50 text-xs font-display font-semibold text-cocoa dark:text-butter-200 shadow-sm"
          >
            <span className="text-sm leading-none">{nightMode ? '☀️' : '🌙'}</span>
            <span>{nightMode ? 'Day Mode' : 'Cozy Night'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
