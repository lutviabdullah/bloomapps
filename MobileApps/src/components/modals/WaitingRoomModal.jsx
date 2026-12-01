import { useState } from 'react';
import TherapistAvatar from '../icons/TherapistAvatar';

export default function WaitingRoomModal({
  therapist,
  booking,
  onEnterChat,
  onLeave,
}) {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  return (
    <div className="text-center">
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-matcha-100 dark:bg-matcha-400/20 text-matcha-500 dark:text-matcha-200 font-display text-[11px] font-bold mb-3">
        <span className="w-2 h-2 rounded-full bg-matcha-400 animate-pulse" />
        Cozy Private Waiting Room
      </span>

      <div className="flex justify-center mb-2.5">
        <TherapistAvatar avatar={therapist.avatar} className="w-20 h-20" />
      </div>
      <h3 className="font-display text-xl font-bold text-cocoa dark:text-twilight-text">
        {therapist.name}
      </h3>
      <p className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted mb-3">
        {booking
          ? `${booking.dateLabel} · ${booking.time} (${booking.format})`
          : therapist.nextAvailable}
      </p>

      <div className="p-3 rounded-2xl bg-butter-100 dark:bg-twilight-soft border border-butter-300/70 dark:border-twilight-border text-[11.5px] font-bold text-cocoa dark:text-butter-200 mb-4">
        🫖 Tip: Unclench your jaw, drop your shoulders, and grab a cozy sip of water before we begin.
      </div>

      <div className="grid grid-cols-2 gap-2.5 mb-3">
        <button
          type="button"
          onClick={() => setMicOn((prev) => !prev)}
          className={`squish-btn py-2.5 rounded-2xl border-2 font-display text-xs font-bold transition ${
            micOn
              ? 'bg-matcha-100 dark:bg-matcha-400/20 border-matcha-300 text-cocoa dark:text-matcha-200'
              : 'bg-sakura-100 dark:bg-sakura-400/20 border-sakura-300 text-sakura-500'
          }`}
        >
          {micOn ? '🎙️ Mic On' : '🔇 Muted'}
        </button>
        <button
          type="button"
          onClick={() => setCamOn((prev) => !prev)}
          className={`squish-btn py-2.5 rounded-2xl border-2 font-display text-xs font-bold transition ${
            camOn
              ? 'bg-matcha-100 dark:bg-matcha-400/20 border-matcha-300 text-cocoa dark:text-matcha-200'
              : 'bg-sakura-100 dark:bg-sakura-400/20 border-sakura-300 text-sakura-500'
          }`}
        >
          {camOn ? '📹 Cam On' : '🙈 Cam Off'}
        </button>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={onLeave}
          className="squish-btn px-4 py-3 rounded-full bg-sakura-100 dark:bg-twilight-soft text-cocoa dark:text-twilight-text font-display text-xs font-bold"
        >
          Leave
        </button>
        <button
          type="button"
          onClick={onEnterChat}
          className="squish-btn flex-1 py-3 rounded-full bg-lavender-400 hover:bg-lavender-500 border-b-4 border-lavender-500 text-white font-display text-xs font-bold"
        >
          Enter Cozy Chat 💬
        </button>
      </div>
    </div>
  );
}
