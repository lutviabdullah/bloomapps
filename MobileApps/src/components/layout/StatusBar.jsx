import { useEffect, useState } from 'react';

function formatClock() {
  const now = new Date();
  let h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, '0');
  h = h % 12 || 12;
  return `${h}:${m}`;
}

export default function StatusBar({ nightMode, onToggleNightMode, onExitFullscreen }) {
  const [clock, setClock] = useState(formatClock);

  useEffect(() => {
    const id = setInterval(() => setClock(formatClock()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative z-30 flex items-center justify-between px-6 pt-3 pb-2 bg-oat/90 dark:bg-twilight-bg/90 backdrop-blur-md shrink-0 select-none">
      <div className="flex items-center gap-2 w-20">
        <span className="text-[12px] font-extrabold tracking-tight text-cocoa dark:text-twilight-text">
          {clock}
        </span>
        <button
          id="exitFullscreenBtn"
          type="button"
          onClick={onExitFullscreen}
          className="hidden items-center gap-1 px-2 py-0.5 rounded-full bg-sakura-100 dark:bg-twilight-soft text-[10px] font-display font-bold text-sakura-500 dark:text-sakura-300"
        >
          ✕ Frame
        </button>
      </div>

      {/* Dynamic Island */}
      <div
        id="dynamicIsland"
        className="w-[96px] h-[24px] rounded-full bg-[#241A29] flex items-center justify-between px-2.5 shadow-inner transition-all"
      >
        <span className="text-[10px] leading-none">{nightMode ? '🌙' : '🌸'}</span>
        <div className="w-2.5 h-2.5 rounded-full bg-[#3D2D47] ring-1 ring-lavender-300/30" />
      </div>

      {/* Quick Night Toggle + Battery */}
      <div className="flex items-center gap-2 text-cocoa dark:text-twilight-text w-20 justify-end">
        <button
          id="inAppThemeBtn"
          type="button"
          aria-label="Toggle Cozy Night Mode"
          onClick={onToggleNightMode}
          className="text-xs leading-none p-1 rounded-full hover:bg-sakura-100 dark:hover:bg-twilight-soft transition"
        >
          {nightMode ? '☀️' : '🌙'}
        </button>
        <div className="w-5 h-2.5 rounded-full border-[1.5px] border-current p-[1.5px] flex items-center">
          <div className="w-full h-full bg-matcha-400 rounded-full" />
        </div>
      </div>
    </div>
  );
}
