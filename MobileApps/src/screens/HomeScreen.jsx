import { useState } from 'react';
import {
  MOODS,
  PAT_AFFIRMATIONS,
  PLANT_LABELS,
  THERAPISTS,
  getGreeting,
} from '../data/bloomwellData';
import BloomyMascot from '../components/icons/BloomyMascot';
import MoodFace from '../components/icons/MoodFace';
import PottedPlant from '../components/icons/PottedPlant';
import TherapistAvatar from '../components/icons/TherapistAvatar';

const PAT_EMOJIS = ['💖', '🌸', '✨', '🌷'];

export default function HomeScreen({
  state,
  onSelectMood,
  onToggleQuest,
  onDeleteQuest,
  onChangeWater,
  onOpenProfile,
  onOpenAddQuest,
  onOpenEcoHabits,
  onOpenBreathing,
  onOpenWaitingRoom,
  onOpenLiveChat,
  onNavigateBooking,
  onNotify,
}) {
  const [patKey, setPatKey] = useState(0);
  const [floatingHearts, setFloatingHearts] = useState([]);

  const moodObj = MOODS.find((m) => m.id === state.selectedMood) || MOODS[0];
  const doneCount = state.quests.filter((q) => q.done).length;
  const totalQuests = Math.max(1, state.quests.length);
  const plantStage =
    doneCount === 0 ? 0 : doneCount >= totalQuests ? 3 : doneCount === 1 ? 1 : 2;
  const nextSession = state.bookings[0] || null;
  const therapist = nextSession
    ? THERAPISTS.find((t) => t.id === nextSession.therapistId) || THERAPISTS[0]
    : THERAPISTS[0];
  const ecoCo2 = state.ecoHabits
    .filter((e) => e.done)
    .reduce((sum, e) => sum + e.co2, 0)
    .toFixed(1);

  const handlePatBloomy = () => {
    setPatKey((k) => k + 1);
    const id = Date.now() + Math.random();
    const emoji = PAT_EMOJIS[Math.floor(Math.random() * PAT_EMOJIS.length)];
    setFloatingHearts((prev) => [...prev, { id, emoji }]);
    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((item) => item.id !== id));
    }, 900);

    const msg = PAT_AFFIRMATIONS[Math.floor(Math.random() * PAT_AFFIRMATIONS.length)];
    onNotify(msg);
  };

  return (
    <div className="screen-enter px-4 pt-2 pb-4 space-y-4">
      {/* Personalized Greeting + Profile Trigger */}
      <div className="flex items-start justify-between gap-2 px-1">
        <div>
          <p className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
            {getGreeting()},
          </p>
          <h1 className="font-display text-2xl font-bold text-cocoa dark:text-twilight-text leading-tight">
            {state.user.name || 'Luna'}! ✨
          </h1>
          <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-lavender-200 dark:bg-lavender-400/25 text-[11px] font-display font-semibold text-cocoa dark:text-lavender-200">
              🌷 {state.user.focus}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-butter-200 dark:bg-butter-300/25 text-[11px] font-display font-semibold text-cocoa dark:text-butter-200">
              🔥 {state.streak} day streak
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenProfile}
          title="Profile & Garden Settings"
          className="squish-btn w-10 h-10 rounded-2xl bg-white dark:bg-twilight-card border-2 border-sakura-200 dark:border-twilight-border flex items-center justify-center text-base shadow-sm"
        >
          ⚙️
        </button>
      </div>

      {/* Interactive Mood Companion Card */}
      <section className="p-4 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-sakura-200/80 dark:border-twilight-border shadow-sm relative overflow-hidden">
        <div className="flex items-center gap-3 mb-3">
          <button
            type="button"
            onClick={handlePatBloomy}
            title="Tap Bloomy for love!"
            className="relative animate-float shrink-0 cursor-pointer focus:outline-none"
          >
            <div key={patKey} className={patKey > 0 ? 'animate-pat' : ''}>
              <BloomyMascot moodId={state.selectedMood} className="w-[72px] h-[72px]" />
            </div>
            {floatingHearts.map((heart) => (
              <span
                key={heart.id}
                className="float-heart text-lg"
                style={{ left: '26px', top: '0px' }}
              >
                {heart.emoji}
              </span>
            ))}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="font-display text-xs font-bold uppercase tracking-wide text-sakura-500 dark:text-sakura-300">
                Bloomy says
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sakura-100 dark:bg-sakura-400/20 text-cocoa dark:text-sakura-200">
                {moodObj.label}
              </span>
            </div>
            <p className="text-xs font-semibold leading-relaxed text-cocoa dark:text-twilight-text">
              “{moodObj.quote}”
            </p>
            <p className="text-[10px] font-bold text-cocoaSoft/75 dark:text-twilight-muted/75 mt-0.5">
              Tap Bloomy for a petal hug 💕
            </p>
          </div>
        </div>

        {/* 5 Tappable Kawaii Mood Buttons */}
        <div className="grid grid-cols-5 gap-1.5">
          {MOODS.map((m) => {
            const active = m.id === state.selectedMood;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectMood(m.id)}
                className={`squish-btn flex flex-col items-center py-2 px-1 rounded-2xl border-2 transition ${
                  active
                    ? 'bg-sakura-100 dark:bg-sakura-400/25 border-sakura-400 scale-[1.04] shadow-sm'
                    : 'bg-oat dark:bg-twilight-bg border-transparent hover:border-sakura-200'
                }`}
              >
                <MoodFace moodId={m.id} className="w-7 h-7" />
                <span className="text-[9.5px] font-extrabold mt-1 text-cocoa dark:text-twilight-text">
                  {m.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Water Your Bloom: Daily Self-Care Quests + Live Growable Plant */}
      <section className="p-4 rounded-[28px] bg-matcha-50 dark:bg-twilight-card border-2 border-matcha-200 dark:border-twilight-border shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="font-display text-base font-bold text-cocoa dark:text-twilight-text">
              Water Your Bloom
            </h2>
            <p className="text-[11px] font-bold text-matcha-500 dark:text-matcha-300">
              {PLANT_LABELS[plantStage]} · {doneCount}/{totalQuests} quests
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-display font-bold px-2.5 py-1 rounded-full bg-white dark:bg-twilight-soft border border-matcha-200 dark:border-twilight-border text-matcha-500 dark:text-matcha-300">
              {Math.round((doneCount / totalQuests) * 100)}%
            </span>
            <button
              type="button"
              onClick={onOpenAddQuest}
              title="Add custom quest"
              className="squish-btn w-7 h-7 rounded-full bg-matcha-400 text-white font-display text-sm font-bold flex items-center justify-center shadow-sm"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-3xl bg-white/85 dark:bg-twilight-bg p-1.5 border-2 border-matcha-200/80 dark:border-twilight-border flex items-center justify-center">
            <PottedPlant stage={plantStage} />
          </div>

          <div className="flex-1 space-y-2">
            {state.quests.map((q) => (
              <div key={q.id} className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onToggleQuest(q.id)}
                  className={`squish-btn flex-1 text-left px-3 py-2 rounded-2xl border-2 flex items-center gap-2 transition ${
                    q.done
                      ? 'bg-matcha-200/70 dark:bg-matcha-400/25 border-matcha-400/70'
                      : 'bg-white dark:bg-twilight-bg border-matcha-200/70 dark:border-twilight-border'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 ${
                      q.done
                        ? 'bg-matcha-400 text-white'
                        : 'border-2 border-matcha-300 dark:border-twilight-border'
                    }`}
                  >
                    {q.done ? '✓' : ''}
                  </span>
                  <span className={`text-xs font-bold leading-tight flex-1 ${q.done ? 'line-through opacity-75' : ''}`}>
                    {q.icon} {q.label}
                  </span>
                </button>
                {q.custom && (
                  <button
                    type="button"
                    onClick={() => onDeleteQuest(q.id)}
                    className="w-6 h-6 rounded-full text-[10px] font-bold text-cocoaSoft hover:text-sakura-500"
                    title="Remove"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cozy Hydration + Eco-Bloom Sustainability Pulse */}
      <div className="grid grid-cols-2 gap-2.5">
        <section className="p-3.5 rounded-[24px] bg-white dark:bg-twilight-card border-2 border-sky-200/80 dark:border-twilight-border shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
              💧 Hydration
            </span>
            <span className="text-[11px] font-display font-bold text-sky-500 dark:text-sky-300">
              {state.waterCups}/8
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-sky-100 dark:bg-twilight-bg overflow-hidden mb-2.5">
            <div
              className="h-full bg-sky-400 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, (state.waterCups / 8) * 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between gap-1.5">
            <button
              type="button"
              onClick={() => onChangeWater(-1)}
              className="squish-btn flex-1 py-1 rounded-xl bg-sky-50 dark:bg-twilight-soft font-display text-xs font-bold text-cocoa dark:text-twilight-text"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => onChangeWater(1)}
              className="squish-btn flex-1 py-1 rounded-xl bg-sky-400 text-white font-display text-xs font-bold"
            >
              +1 Cup
            </button>
          </div>
        </section>

        <section className="p-3.5 rounded-[24px] bg-matcha-50/70 dark:bg-twilight-card border-2 border-matcha-200/90 dark:border-twilight-border shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-1">
            <span className="font-display text-xs font-bold text-cocoa dark:text-twilight-text">
              🌍 Eco-Care
            </span>
            <span className="text-[10.5px] font-display font-bold text-matcha-500 dark:text-matcha-300">
              {ecoCo2}kg CO₂
            </span>
          </div>
          <p className="text-[10.5px] font-semibold text-cocoaSoft dark:text-twilight-muted leading-snug mb-2">
            Small planet-kind steps today
          </p>
          <button
            type="button"
            onClick={onOpenEcoHabits}
            className="squish-btn w-full py-1.5 rounded-xl bg-matcha-400 text-white font-display text-[11px] font-bold"
          >
            Eco Habits ({state.ecoHabits.filter((e) => e.done).length}/{state.ecoHabits.length})
          </button>
        </section>
      </div>

      {/* Quick Action: Breathe with Bloomy */}
      <button
        type="button"
        onClick={onOpenBreathing}
        className="squish-btn w-full p-4 rounded-[28px] bg-gradient-to-r from-lavender-200 via-sakura-100 to-butter-100 dark:from-lavender-500/30 dark:via-sakura-400/25 dark:to-twilight-card border-2 border-b-4 border-lavender-300/80 dark:border-lavender-400/40 flex items-center justify-between gap-3 text-left shadow-sm"
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/80 dark:bg-twilight-bg flex items-center justify-center shadow-sm">
            <BloomyMascot moodId="cloudy" className="w-10 h-10" />
          </div>
          <div>
            <div className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
              Breathe with Bloomy
            </div>
            <div className="text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted">
              4-7-8, Box &amp; 60s flower-petal calm
            </div>
          </div>
        </div>
        <span className="px-3 py-1.5 rounded-full bg-white dark:bg-twilight-bg font-display text-xs font-bold text-lavender-500 dark:text-lavender-300 shadow-sm">
          Start 🌬️
        </span>
      </button>

      {/* Upcoming Session Card */}
      <section className="p-4 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border shadow-sm">
        {nextSession ? (
          <>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-sakura-100 dark:bg-sakura-400/20 font-display text-[11px] font-bold text-sakura-500 dark:text-sakura-200">
                <span className="w-2 h-2 rounded-full bg-sakura-400 animate-ping" />
                Upcoming {nextSession.format} Chat
              </span>
              <button
                type="button"
                onClick={onNavigateBooking}
                className="font-display text-[11px] font-bold text-lavender-500 dark:text-lavender-300 hover:underline"
              >
                Manage
              </button>
            </div>
            <div className="flex items-center gap-3 mb-3.5">
              <TherapistAvatar avatar={therapist.avatar} className="w-12 h-12" />
              <div className="min-w-0 flex-1">
                <div className="font-display text-sm font-bold text-cocoa dark:text-twilight-text truncate">
                  {nextSession.therapistName}
                </div>
                <div className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
                  {nextSession.dateLabel} · {nextSession.time}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onOpenWaitingRoom(therapist, nextSession)}
                className="squish-btn py-2.5 rounded-full bg-lavender-100 dark:bg-twilight-soft border-b-4 border-lavender-200 dark:border-twilight-border text-cocoa dark:text-twilight-text font-display text-xs font-bold"
              >
                ☕ Waiting Room
              </button>
              <button
                type="button"
                onClick={() => onOpenLiveChat(therapist)}
                className="squish-btn py-2.5 rounded-full bg-lavender-400 hover:bg-lavender-500 border-b-4 border-lavender-500 text-white font-display text-xs font-bold shadow-sm"
              >
                💬 Cozy Chat
              </button>
            </div>
          </>
        ) : (
          <div className="text-center py-2">
            <p className="font-display text-sm font-bold text-cocoa dark:text-twilight-text mb-1">
              No upcoming chat scheduled
            </p>
            <p className="text-xs font-semibold text-cocoaSoft dark:text-twilight-muted mb-3">
              Book a warm session whenever you feel ready.
            </p>
            <button
              type="button"
              onClick={onNavigateBooking}
              className="squish-btn w-full py-2.5 rounded-full bg-sakura-400 text-white font-display text-xs font-bold border-b-4 border-sakura-500"
            >
              Book a Care Chat 🌸
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
