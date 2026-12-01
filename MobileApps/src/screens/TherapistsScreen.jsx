import { THERAPISTS } from '../data/bloomwellData';
import BloomyMascot from '../components/icons/BloomyMascot';
import TherapistAvatar from '../components/icons/TherapistAvatar';

const FILTERS = ['All', 'Anxiety', 'Sleep', 'Burnout', 'Self-Love', 'Saved'];

export default function TherapistsScreen({
  search,
  filter,
  favorites,
  onSearchChange,
  onFilterChange,
  onClearFilters,
  onToggleFavorite,
  onOpenDetail,
  onOpenChat,
  onBookTherapist,
}) {
  const q = search.trim().toLowerCase();
  const list = THERAPISTS.filter((t) => {
    const okCat =
      filter === 'All' ||
      (filter === 'Saved' && favorites.includes(t.id)) ||
      t.specialties.includes(filter);
    const okQ =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.bio.toLowerCase().includes(q) ||
      t.specialties.some((s) => s.toLowerCase().includes(q));
    return okCat && okQ;
  });

  return (
    <div className="screen-enter px-4 pt-2 pb-4 space-y-4">
      <div className="px-1">
        <h1 className="font-display text-2xl font-bold text-cocoa dark:text-twilight-text">
          Care Companions
        </h1>
        <p className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
          Kind, licensed humans ready to listen softly.
        </p>
      </div>

      <div className="relative">
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm pointer-events-none">
          🔍
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search companion or specialty..."
          className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white dark:bg-twilight-card border-2 border-sakura-200 dark:border-twilight-border text-xs font-bold focus:outline-none focus:border-sakura-400"
        />
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto phone-scroll pb-0.5">
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              onClick={() => onFilterChange(f)}
              className={`squish-btn px-3.5 py-1.5 rounded-full font-display text-xs font-bold whitespace-nowrap border-2 transition ${
                active
                  ? 'bg-matcha-400 text-white border-matcha-500 shadow-sm'
                  : 'bg-white dark:bg-twilight-card border-matcha-200/80 dark:border-twilight-border text-cocoa dark:text-twilight-text'
              }`}
            >
              {f === 'Saved' ? '❤️ Saved' : f}
            </button>
          );
        })}
      </div>

      <div className="space-y-3">
        {list.length === 0 ? (
          <div className="p-6 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-sakura-200 dark:border-twilight-border text-center">
            <div className="flex justify-center mb-2">
              <BloomyMascot moodId="cloudy" className="w-14 h-14" />
            </div>
            <p className="font-display text-sm font-bold">No companions found</p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-2 font-display text-xs font-bold text-sakura-500 underline"
            >
              Show all companions
            </button>
          </div>
        ) : (
          list.map((t) => {
            const isFav = favorites.includes(t.id);
            return (
              <article
                key={t.id}
                className="p-4 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-sakura-200/75 dark:border-twilight-border shadow-sm space-y-3"
              >
                <div className="flex items-start gap-3">
                  <TherapistAvatar avatar={t.avatar} className="w-14 h-14" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(t)}
                        className="font-display text-base font-bold text-cocoa dark:text-twilight-text truncate hover:text-sakura-500 text-left"
                      >
                        {t.name}
                      </button>
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="px-2 py-0.5 rounded-full bg-butter-200 dark:bg-butter-300/25 text-[11px] font-display font-bold text-cocoa dark:text-butter-200">
                          ★ {t.rating.toFixed(1)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(t.id)}
                          className="squish-btn w-7 h-7 rounded-full bg-sakura-50 dark:bg-twilight-soft flex items-center justify-center text-xs"
                          title="Save companion"
                        >
                          {isFav ? '❤️' : '🤍'}
                        </button>
                      </div>
                    </div>
                    <p className="text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted">
                      {t.credentials} · {t.rate}/chat
                    </p>
                    <span className="mt-1.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-matcha-100 dark:bg-matcha-400/20 text-[10.5px] font-display font-bold text-matcha-500 dark:text-matcha-200">
                      🌱 {t.nextAvailable}
                    </span>
                  </div>
                </div>

                <p className="text-xs font-semibold leading-relaxed text-cocoaSoft dark:text-twilight-muted">
                  {t.bio}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {t.specialties.map((sp) => (
                    <span
                      key={sp}
                      className="px-2.5 py-0.5 rounded-full bg-lavender-100 dark:bg-twilight-soft text-[10.5px] font-display font-semibold text-cocoa dark:text-lavender-200"
                    >
                      {sp}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenChat(t)}
                    className="squish-btn py-2.5 rounded-full bg-lavender-100 dark:bg-twilight-soft border-b-4 border-lavender-200 dark:border-twilight-border text-cocoa dark:text-twilight-text font-display text-xs font-bold"
                  >
                    Quick Chat 💬
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookTherapist(t.id)}
                    className="squish-btn py-2.5 rounded-full bg-sakura-400 hover:bg-sakura-500 border-b-4 border-sakura-500 text-white font-display text-xs font-bold shadow-sm"
                  >
                    Book Session 🌸
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
