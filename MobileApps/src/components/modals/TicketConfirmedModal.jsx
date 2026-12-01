import BloomyMascot from '../icons/BloomyMascot';

export default function TicketConfirmedModal({ booking, onGoHome }) {
  return (
    <div className="text-center">
      <div className="flex justify-center animate-float mb-2">
        <BloomyMascot moodId="blooming" className="w-20 h-20" />
      </div>
      <h3 className="font-display text-xl font-bold text-cocoa dark:text-twilight-text">
        Ticket Confirmed! 🎟️
      </h3>
      <p className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted mt-1 mb-4">
        Your cozy chat is all set and synced to your Home Garden.
      </p>
      <div className="p-3.5 rounded-2xl bg-sakura-50 dark:bg-twilight-soft border-2 border-dashed border-sakura-300 dark:border-twilight-border text-xs font-bold space-y-1 mb-5">
        <div className="font-display text-sm text-cocoa dark:text-twilight-text">
          {booking.therapistName}
        </div>
        <div className="text-cocoaSoft dark:text-twilight-muted">
          {booking.dateLabel} at {booking.time}
        </div>
        <div className="text-sakura-500 dark:text-sakura-300">{booking.format} Session</div>
      </div>
      <button
        type="button"
        onClick={onGoHome}
        className="squish-btn w-full py-3 rounded-full bg-matcha-400 hover:bg-matcha-500 border-b-4 border-matcha-500 text-white font-display text-xs font-bold"
      >
        Back to Home Garden 🌸
      </button>
    </div>
  );
}
