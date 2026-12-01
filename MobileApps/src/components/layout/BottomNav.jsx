const TAB_COLORS = {
  home: 'bg-sakura-100 dark:bg-sakura-400/20 text-sakura-500 dark:text-sakura-200',
  therapists: 'bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-200',
  booking: 'bg-lavender-100 dark:bg-lavender-400/20 text-lavender-500 dark:text-lavender-200',
  journal: 'bg-butter-200 dark:bg-butter-300/20 text-cocoa dark:text-butter-200',
};

const TABS = [
  {
    id: 'home',
    label: 'Home',
    icon: (
      <svg className="w-5 h-5 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="M9 22V12h6v10" />
      </svg>
    ),
  },
  {
    id: 'therapists',
    label: 'Care',
    icon: (
      <svg className="w-5 h-5 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    ),
  },
  {
    id: 'booking',
    label: 'Booking',
    icon: (
      <svg className="w-5 h-5 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="4" rx="4" />
        <path d="M16 2v4" />
        <path d="M8 2v4" />
        <path d="M3 10h18" />
      </svg>
    ),
  },
  {
    id: 'journal',
    label: 'Journal',
    icon: (
      <svg className="w-5 h-5 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
        <path d="M9 7h6" />
        <path d="M9 11h4" />
      </svg>
    ),
  },
];

export default function BottomNav({ activeScreen, onNavigate }) {
  if (activeScreen === 'onboarding') return null;

  return (
    <div id="bottomNavWrapper" className="pointer-events-none absolute bottom-3 left-3 right-3 z-30 transition-all">
      <nav
        id="bottomNav"
        aria-label="App Navigation"
        className="pointer-events-auto bg-white/95 dark:bg-twilight-card/95 backdrop-blur-md border-2 border-sakura-200/80 dark:border-twilight-border rounded-[28px] px-2 py-2 shadow-[0_12px_30px_-8px_rgba(74,53,72,0.22)] dark:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.55)]"
      >
        <div className="grid grid-cols-4 gap-1">
          {TABS.map((tab) => {
            const active = activeScreen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                className={
                  active
                    ? `squish-btn flex flex-col items-center justify-center py-1.5 rounded-2xl transition-all ${TAB_COLORS[tab.id]}`
                    : 'squish-btn flex flex-col items-center justify-center py-1.5 rounded-2xl text-cocoaSoft/70 dark:text-twilight-muted/65 hover:text-cocoa dark:hover:text-twilight-text transition-all'
                }
              >
                {tab.icon}
                <span className="font-display text-[10px] font-semibold">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
