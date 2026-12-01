import { DATES, THERAPISTS, TIME_SLOTS } from '../data/bloomwellData';
import TherapistAvatar from '../components/icons/TherapistAvatar';

const FORMATS = [
  { id: 'Video', icon: '🫖', label: 'Video' },
  { id: 'Audio', icon: '🎧', label: 'Audio' },
  { id: 'Chat', icon: '💌', label: 'Chat' },
];

export default function BookingScreen({
  bookingDraft,
  bookings,
  onUpdateDraft,
  onConfirmBooking,
  onCancelBooking,
}) {
  const therapist =
    THERAPISTS.find((x) => x.id === bookingDraft.therapistId) || THERAPISTS[0];
  const dateObj = DATES[bookingDraft.dateIdx] || DATES[0];

  return (
    <div className="screen-enter px-4 pt-2 pb-4 space-y-4">
      <div className="px-1">
        <h1 className="font-display text-2xl font-bold text-cocoa dark:text-twilight-text">
          Cozy Booking
        </h1>
        <p className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
          Reserve a gentle time just for you.
        </p>
      </div>

      {/* Companion Picker */}
      <div>
        <span className="font-display text-[11px] font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted px-1 block mb-1.5">
          Your Companion
        </span>
        <div className="flex gap-2 overflow-x-auto phone-scroll pb-1">
          {THERAPISTS.map((item) => {
            const active = item.id === therapist.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onUpdateDraft({ therapistId: item.id })}
                className={`squish-btn flex items-center gap-2.5 p-2 pr-3.5 rounded-full border-2 shrink-0 transition ${
                  active
                    ? 'bg-sakura-100 dark:bg-sakura-400/25 border-sakura-400 shadow-sm'
                    : 'bg-white dark:bg-twilight-card border-sakura-200/70 dark:border-twilight-border'
                }`}
              >
                <TherapistAvatar avatar={item.avatar} className="w-9 h-9" />
                <div className="text-left">
                  <div className="font-display text-xs font-bold leading-tight">{item.name}</div>
                  <div className="text-[10px] font-bold text-cocoaSoft dark:text-twilight-muted">
                    {item.rate} · 50m
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Day Picker */}
      <div>
        <span className="font-display text-[11px] font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted px-1 block mb-1.5">
          Pick a Day
        </span>
        <div className="flex gap-2 overflow-x-auto phone-scroll pb-1">
          {DATES.map((day, idx) => {
            const active = idx === bookingDraft.dateIdx;
            return (
              <button
                key={day.id}
                type="button"
                onClick={() => onUpdateDraft({ dateIdx: idx })}
                className={`squish-btn flex flex-col items-center justify-center min-w-[58px] py-2.5 rounded-[22px] border-2 border-b-4 transition ${
                  active
                    ? 'bg-lavender-400 text-white border-lavender-500 shadow-sm'
                    : 'bg-white dark:bg-twilight-card border-lavender-200 dark:border-twilight-border text-cocoa dark:text-twilight-text'
                }`}
              >
                <span
                  className={`text-[10px] font-bold ${
                    active ? 'text-lavender-50' : 'text-cocoaSoft dark:text-twilight-muted'
                  }`}
                >
                  {day.shortDay}
                </span>
                <span className="font-display text-base font-bold leading-tight">
                  {day.dateNum}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time Picker */}
      <div>
        <span className="font-display text-[11px] font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted px-1 block mb-1.5">
          Pick a Time
        </span>
        <div className="grid grid-cols-3 gap-2">
          {TIME_SLOTS.map((slot) => {
            const active = bookingDraft.time === slot;
            const alreadyBooked = bookings.some(
              (b) =>
                b.therapistId === therapist.id &&
                b.dateIdx === bookingDraft.dateIdx &&
                b.time === slot
            );
            return (
              <button
                key={slot}
                type="button"
                disabled={alreadyBooked}
                onClick={() => onUpdateDraft({ time: slot })}
                className={`squish-btn py-2.5 rounded-2xl border-2 font-display text-xs font-bold transition ${
                  alreadyBooked
                    ? 'opacity-45 cursor-not-allowed bg-oat dark:bg-twilight-bg border-sakura-200/40 line-through'
                    : active
                      ? 'bg-matcha-400 text-white border-matcha-500 shadow-sm'
                      : 'bg-white dark:bg-twilight-card border-matcha-200/80 dark:border-twilight-border text-cocoa dark:text-twilight-text'
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      {/* Format Picker */}
      <div>
        <span className="font-display text-[11px] font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted px-1 block mb-1.5">
          Session Format
        </span>
        <div className="grid grid-cols-3 gap-2">
          {FORMATS.map((fmt) => {
            const active = bookingDraft.format === fmt.id;
            return (
              <button
                key={fmt.id}
                type="button"
                onClick={() => onUpdateDraft({ format: fmt.id })}
                className={`squish-btn py-2.5 rounded-2xl border-2 font-display text-xs font-bold flex flex-col items-center gap-0.5 transition ${
                  active
                    ? 'bg-butter-200 dark:bg-butter-300/30 border-butter-300 text-cocoa dark:text-butter-100 shadow-sm'
                    : 'bg-white dark:bg-twilight-card border-sakura-200/70 dark:border-twilight-border text-cocoa dark:text-twilight-text'
                }`}
              >
                <span className="text-base">{fmt.icon}</span>
                <span>{fmt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Optional Note */}
      <div>
        <span className="font-display text-[11px] font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted px-1 block mb-1.5">
          Optional Note
        </span>
        <input
          type="text"
          value={bookingDraft.note || ''}
          onChange={(e) => onUpdateDraft({ note: e.target.value })}
          placeholder="Anything you’d like to focus on?"
          className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-twilight-card border-2 border-sakura-200/80 dark:border-twilight-border text-xs font-semibold focus:outline-none focus:border-sakura-400"
        />
      </div>

      {/* Pastel Ticket Card */}
      <div className="relative rounded-[28px] bg-sakura-50 dark:bg-twilight-card border-2 border-sakura-200 dark:border-twilight-border overflow-hidden shadow-sm">
        <div className="p-4 pb-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <TherapistAvatar avatar={therapist.avatar} className="w-10 h-10" />
            <div>
              <div className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
                {therapist.name}
              </div>
              <div className="text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted">
                {bookingDraft.format} Session · 50 min
              </div>
            </div>
          </div>
          <span className="font-display text-base font-bold text-sakura-500 dark:text-sakura-300">
            {therapist.rate}
          </span>
        </div>

        <div className="relative py-2">
          <div className="border-t-2 border-dashed border-sakura-300/80 dark:border-twilight-border" />
          <div className="ticket-notch-left bg-oat dark:bg-twilight-bg border-r-2 border-sakura-200 dark:border-twilight-border" />
          <div className="ticket-notch-right bg-oat dark:bg-twilight-bg border-l-2 border-sakura-200 dark:border-twilight-border" />
        </div>

        <div className="px-4 pt-1 pb-4 flex items-center justify-between text-xs font-bold">
          <span className="text-cocoaSoft dark:text-twilight-muted">📅 {dateObj.full}</span>
          <span className="px-2.5 py-0.5 rounded-full bg-white dark:bg-twilight-soft text-cocoa dark:text-twilight-text">
            ⏰ {bookingDraft.time}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onConfirmBooking}
        className="squish-btn w-full py-3.5 rounded-full bg-sakura-400 hover:bg-sakura-500 border-b-4 border-sakura-500 text-white font-display text-sm font-bold shadow-md"
      >
        Confirm Booking 🎟️✨
      </button>

      {/* My Bookings List */}
      <section className="pt-2 space-y-2.5">
        <h2 className="font-display text-xs font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted px-1">
          My Bookings ({bookings.length})
        </h2>
        {bookings.length === 0 ? (
          <div className="p-4 rounded-[22px] bg-white/70 dark:bg-twilight-card border-2 border-dashed border-sakura-200 dark:border-twilight-border text-center text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
            No active tickets yet. Pick a cozy slot above!
          </div>
        ) : (
          bookings.map((bk) => (
            <div
              key={bk.id}
              className="p-3.5 rounded-[22px] bg-white dark:bg-twilight-card border-2 border-lavender-200/80 dark:border-twilight-border flex items-center justify-between gap-2 shadow-sm"
            >
              <div className="min-w-0">
                <div className="font-display text-xs font-bold truncate">{bk.therapistName}</div>
                <div className="text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted">
                  {bk.dateLabel} · {bk.time} ({bk.format})
                </div>
                {bk.note && (
                  <div className="text-[10.5px] font-semibold text-sakura-500 dark:text-sakura-300 truncate mt-0.5">
                    “{bk.note}”
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => onCancelBooking(bk.id)}
                className="squish-btn px-3 py-1.5 rounded-full bg-sakura-50 dark:bg-twilight-soft text-[11px] font-display font-bold text-sakura-500 shrink-0"
              >
                Cancel
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
