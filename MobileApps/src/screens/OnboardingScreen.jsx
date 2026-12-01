import { FOCUS_CHIPS, MOODS, SESSION_STYLES } from '../data/bloomwellData';
import BloomyMascot from '../components/icons/BloomyMascot';
import MoodFace from '../components/icons/MoodFace';

export default function OnboardingScreen({
  step,
  user,
  onNameChange,
  onSelectVibe,
  onSelectFocus,
  onSelectSessionStyle,
  onPrevStep,
  onNextStep,
  onSkip,
}) {
  return (
    <div className="screen-enter min-h-full flex flex-col justify-between px-5 pt-2 pb-6">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5">
            {[1, 2, 3].map((i) => (
              <span
                key={i}
                className={`h-2.5 rounded-full transition-all ${
                  i === step
                    ? 'w-8 bg-sakura-400'
                    : i < step
                      ? 'w-3 bg-matcha-400'
                      : 'w-2.5 bg-sakura-200 dark:bg-twilight-soft'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={onSkip}
            className="font-display text-xs font-semibold text-cocoaSoft dark:text-twilight-muted hover:text-sakura-500"
          >
            Skip
          </button>
        </div>

        {step === 1 && (
          <>
            <div className="flex flex-col items-center text-center mb-4">
              <div className="animate-float mb-2">
                <BloomyMascot moodId={user.vibe} className="w-24 h-24" />
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-butter-200 dark:bg-twilight-soft text-[11px] font-display font-semibold text-cocoa dark:text-butter-200 mb-2">
                ✨ Hi! I’m Bloomy
              </span>
              <h1 className="font-display text-2xl font-bold leading-tight text-cocoa dark:text-twilight-text">
                Welcome to your cozy garden
              </h1>
              <p className="text-xs font-semibold text-cocoaSoft dark:text-twilight-muted mt-1">
                Let’s personalize your gentle wellness space.
              </p>
            </div>

            <div className="bg-white dark:bg-twilight-card rounded-[26px] p-4 border-2 border-sakura-200/70 dark:border-twilight-border shadow-sm space-y-4">
              <label className="block">
                <span className="font-display text-xs font-semibold text-cocoaSoft dark:text-twilight-muted">
                  What should Bloomy call you?
                </span>
                <input
                  id="obNameInput"
                  type="text"
                  value={user.name}
                  onChange={(e) => onNameChange(e.target.value)}
                  placeholder="Your sweet name..."
                  className="mt-1.5 w-full px-4 py-2.5 rounded-2xl bg-oat dark:bg-twilight-bg border-2 border-sakura-200 dark:border-twilight-border font-display text-sm font-semibold focus:outline-none focus:border-sakura-400"
                />
              </label>

              <div>
                <span className="font-display text-xs font-semibold text-cocoaSoft dark:text-twilight-muted block mb-2">
                  How is your heart feeling right now?
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {MOODS.map((m) => {
                    const active = user.vibe === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onSelectVibe(m.id)}
                        className={`squish-btn flex flex-col items-center py-2 px-1 rounded-2xl border-2 transition ${
                          active
                            ? 'bg-sakura-100 dark:bg-sakura-400/25 border-sakura-400 scale-105'
                            : 'bg-oat dark:bg-twilight-bg border-transparent'
                        }`}
                      >
                        <MoodFace moodId={m.id} className="w-7 h-7" />
                        <span className="text-[9.5px] font-bold mt-1">{m.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="text-center mb-4">
              <div className="inline-block animate-float mb-1">
                <BloomyMascot moodId="sunny" className="w-16 h-16" />
              </div>
              <h1 className="font-display text-2xl font-bold text-cocoa dark:text-twilight-text">
                What shall we nurture?
              </h1>
              <p className="text-xs font-semibold text-cocoaSoft dark:text-twilight-muted mt-1">
                Pick your main wellness bloom for this week.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 justify-center py-2">
              {FOCUS_CHIPS.map((c) => {
                const active = user.focus === c.label;
                return (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => onSelectFocus(c.label, c.filter)}
                    className={`squish-btn flex items-center gap-2 px-4 py-3 rounded-full border-2 font-display text-sm font-semibold transition ${
                      active
                        ? 'bg-sakura-400 text-white border-sakura-500 border-b-4 shadow-md'
                        : `${c.bg} text-cocoa dark:text-twilight-text border-white dark:border-twilight-border border-b-4`
                    }`}
                  >
                    <span className="text-base">{c.icon}</span>
                    <span>{c.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 p-3.5 rounded-[24px] bg-matcha-100/80 dark:bg-twilight-card border-2 border-matcha-200 dark:border-twilight-border text-center">
              <p className="text-xs font-bold text-cocoa dark:text-matcha-200">
                🌱 Bloomy will match your Care Companions to{' '}
                <span className="underline">{user.focus}</span>.
              </p>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="text-center mb-4">
              <div className="inline-block animate-float mb-1">
                <BloomyMascot moodId="blooming" className="w-16 h-16" />
              </div>
              <h1 className="font-display text-2xl font-bold text-cocoa dark:text-twilight-text">
                Pick your cozy chat style
              </h1>
              <p className="text-xs font-semibold text-cocoaSoft dark:text-twilight-muted mt-1">
                How do you feel most comfortable connecting?
              </p>
            </div>

            <div className="space-y-3">
              {SESSION_STYLES.map((st) => {
                const active = user.sessionStyle === st.label;
                return (
                  <button
                    key={st.label}
                    type="button"
                    onClick={() => onSelectSessionStyle(st.label, st.fmt)}
                    className={`squish-btn w-full text-left p-4 rounded-[26px] border-2 border-b-4 flex items-center gap-3.5 transition ${
                      active
                        ? 'bg-lavender-400 text-white border-lavender-500 shadow-md'
                        : 'bg-white dark:bg-twilight-card border-sakura-200/80 dark:border-twilight-border'
                    }`}
                  >
                    <span
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${
                        active ? 'bg-white/25' : st.bg
                      }`}
                    >
                      {st.icon}
                    </span>
                    <div className="flex-1">
                      <div className="font-display text-sm font-bold">{st.label}</div>
                      <div
                        className={`text-[11.5px] font-semibold ${
                          active ? 'text-lavender-50' : 'text-cocoaSoft dark:text-twilight-muted'
                        }`}
                      >
                        {st.desc}
                      </div>
                    </div>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        active
                          ? 'bg-white text-lavender-500'
                          : 'bg-oat dark:bg-twilight-bg border border-sakura-200 dark:border-twilight-border'
                      }`}
                    >
                      {active ? '✓' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      <div className="pt-5 flex items-center gap-2.5">
        {step > 1 && (
          <button
            type="button"
            onClick={onPrevStep}
            className="squish-btn px-5 py-3.5 rounded-full bg-lavender-100 dark:bg-twilight-card border-2 border-b-4 border-lavender-200 dark:border-twilight-border font-display text-sm font-bold text-cocoa dark:text-twilight-text"
          >
            Back
          </button>
        )}
        <button
          type="button"
          onClick={onNextStep}
          className="squish-btn flex-1 py-3.5 rounded-full bg-sakura-400 hover:bg-sakura-500 border-b-4 border-sakura-500 text-white font-display text-sm font-bold shadow-md"
        >
          {step < 3 ? 'Next Step ✨' : 'Enter My Garden 🌸'}
        </button>
      </div>
    </div>
  );
}
