import TherapistAvatar from '../icons/TherapistAvatar';

export default function TherapistDetailModal({ therapist, onBook, onClose }) {
  return (
    <div>
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <TherapistAvatar avatar={therapist.avatar} className="w-16 h-16" />
          <div>
            <h3 className="font-display text-lg font-bold">{therapist.name}</h3>
            <p className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
              {therapist.credentials}
            </p>
            <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-butter-200 dark:bg-butter-300/25 text-[11px] font-display font-bold">
              ★ {therapist.rating.toFixed(1)} ({therapist.reviews} reviews)
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-sakura-100 dark:bg-twilight-soft font-bold text-xs"
        >
          ✕
        </button>
      </div>

      <p className="text-xs font-semibold leading-relaxed text-cocoa dark:text-twilight-text mb-3">
        {therapist.bio}
      </p>

      <div className="p-3 rounded-2xl bg-oat dark:bg-twilight-bg border border-sakura-200/70 dark:border-twilight-border text-xs font-bold space-y-1 mb-4">
        <div>🗣️ Languages: {therapist.languages.join(', ')}</div>
        <div>🌱 Next open: {therapist.nextAvailable}</div>
        <div>🎟️ Session rate: {therapist.rate} / 50 min</div>
      </div>

      <button
        type="button"
        onClick={() => onBook(therapist.id)}
        className="squish-btn w-full py-3 rounded-full bg-sakura-400 border-b-4 border-sakura-500 text-white font-display text-xs font-bold"
      >
        Book with {therapist.name.split(' ')[0]} 🌸
      </button>
    </div>
  );
}
