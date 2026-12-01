import { useRef, useState } from 'react';
import { JOURNAL_PROMPTS, MOODS } from '../data/bloomwellData';
import MoodFace from '../components/icons/MoodFace';

const CHART_W = 300;
const CHART_H = 96;
const PAD_X = 20;
const PAD_Y = 16;

export default function JournalScreen({
  weeklyMoods,
  selectedChartDayIdx,
  journalSticker,
  journalFilter,
  journalEntries,
  onSelectChartDay,
  onSelectSticker,
  onChangeFilter,
  onAddEntry,
  onToggleStar,
  onDeleteEntry,
  onNotify,
}) {
  const [noteText, setNoteText] = useState('');
  const textareaRef = useRef(null);

  const pts = weeklyMoods.map((m, i) => {
    const x = PAD_X + (i * (CHART_W - PAD_X * 2)) / (weeklyMoods.length - 1);
    const y = CHART_H - PAD_Y - ((m.score - 1) / 4) * (CHART_H - PAD_Y * 2);
    return { x, y, day: m.day, score: m.score, mood: m.mood || 'blooming' };
  });

  let smoothPath = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const midX = (p0.x + p1.x) / 2;
    smoothPath += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  const areaPath = `${smoothPath} L ${pts[pts.length - 1].x} ${CHART_H - 2} L ${pts[0].x} ${CHART_H - 2} Z`;

  const selectedDay = pts[selectedChartDayIdx] || pts[pts.length - 1];
  const selectedDayMood = MOODS.find((m) => m.id === selectedDay.mood) || MOODS[0];
  const avgScore = (
    weeklyMoods.reduce((sum, item) => sum + item.score, 0) / weeklyMoods.length
  ).toFixed(1);

  const filteredEntries = journalEntries.filter((entry) => {
    if (journalFilter === 'starred') return entry.starred;
    if (journalFilter !== 'all') return entry.mood === journalFilter;
    return true;
  });

  const handlePromptClick = (prompt) => {
    setNoteText(`${prompt} `);
    textareaRef.current?.focus();
  };

  const handleSaveNote = () => {
    const clean = noteText.trim();
    if (!clean) {
      onNotify('Write a sweet note first ✏️');
      textareaRef.current?.focus();
      return;
    }
    onAddEntry(clean);
    setNoteText('');
  };

  return (
    <div className="screen-enter px-4 pt-2 pb-4 space-y-4">
      <div className="px-1">
        <h1 className="font-display text-2xl font-bold text-cocoa dark:text-twilight-text">
          Sweet Reflections
        </h1>
        <p className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
          Tap any day on your Mood Bloom or write a note.
        </p>
      </div>

      {/* Interactive 7-Day Mood Bloom Chart */}
      <section className="p-4 rounded-[28px] bg-white dark:bg-twilight-card border-2 border-lavender-200 dark:border-twilight-border shadow-sm">
        <div className="flex items-center justify-between mb-1">
          <h2 className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
            🌸 7-Day Mood Bloom
          </h2>
          <span className="px-2.5 py-0.5 rounded-full bg-lavender-100 dark:bg-lavender-400/20 font-display text-[11px] font-bold text-lavender-500 dark:text-lavender-200">
            Avg {avgScore} ★
          </span>
        </div>
        <div className="text-[11px] font-bold text-cocoaSoft dark:text-twilight-muted mb-2">
          {selectedDay.day}:{' '}
          <span className="text-sakura-500 dark:text-sakura-300">
            {selectedDayMood.label} ({selectedDay.score}/5)
          </span>
        </div>

        <svg viewBox={`0 0 ${CHART_W} ${CHART_H + 22}`} className="w-full h-auto overflow-visible">
          <defs>
            <linearGradient id="cuteAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF8FAB" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#E7DCFA" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          <line
            x1={PAD_X}
            y1={PAD_Y}
            x2={CHART_W - PAD_X}
            y2={PAD_Y}
            stroke="currentColor"
            className="text-sakura-200 dark:text-twilight-border"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />
          <line
            x1={PAD_X}
            y1={CHART_H / 2}
            x2={CHART_W - PAD_X}
            y2={CHART_H / 2}
            stroke="currentColor"
            className="text-sakura-200 dark:text-twilight-border"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />
          <line
            x1={PAD_X}
            y1={CHART_H - PAD_Y}
            x2={CHART_W - PAD_X}
            y2={CHART_H - PAD_Y}
            stroke="currentColor"
            className="text-sakura-200 dark:text-twilight-border"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />

          <path d={areaPath} fill="url(#cuteAreaGrad)" />
          <path d={smoothPath} fill="none" stroke="#FF8FAB" strokeWidth="3.2" strokeLinecap="round" />

          {pts.map((p, idx) => {
            const isSel = idx === selectedChartDayIdx;
            return (
              <g
                key={p.day}
                onClick={() => onSelectChartDay(idx)}
                className="cursor-pointer"
              >
                <circle cx={p.x} cy={p.y} r="14" fill="transparent" />
                {isSel ? (
                  <>
                    <circle cx={p.x} cy={p.y} r="9" fill="#FFD6E0" opacity="0.75" />
                    <circle cx={p.x} cy={p.y} r="5.2" fill="#FF8FAB" stroke="#FFFFFF" strokeWidth="2" />
                  </>
                ) : (
                  <circle cx={p.x} cy={p.y} r="4.2" fill="#A78BFA" stroke="#FFFFFF" strokeWidth="2" />
                )}
                <text
                  x={p.x}
                  y={CHART_H + 15}
                  textAnchor="middle"
                  className="fill-cocoaSoft dark:fill-twilight-muted text-[9.5px] font-bold"
                >
                  {p.day}
                </text>
              </g>
            );
          })}
        </svg>
      </section>

      {/* Cozy Scrapbook Note Composer */}
      <section className="p-4 rounded-[28px] bg-butter-100/70 dark:bg-twilight-card border-2 border-butter-300/80 dark:border-twilight-border shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
            ✏️ New Note
          </h2>
          <div className="flex gap-1">
            {MOODS.map((m) => (
              <button
                key={m.id}
                type="button"
                title={m.label}
                onClick={() => onSelectSticker(m.id)}
                className={`squish-btn rounded-full p-0.5 border-2 transition ${
                  journalSticker === m.id
                    ? 'border-sakura-400 scale-110 bg-white'
                    : 'border-transparent opacity-70'
                }`}
              >
                <MoodFace moodId={m.id} className="w-6 h-6" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-1.5 overflow-x-auto phone-scroll pb-0.5">
          {JOURNAL_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handlePromptClick(prompt)}
              className="squish-btn px-3 py-1 rounded-full bg-white dark:bg-twilight-soft border border-butter-300 dark:border-twilight-border text-[11px] font-display font-semibold text-cocoa dark:text-butter-200 whitespace-nowrap"
            >
              ✨ {prompt}
            </button>
          ))}
        </div>

        <textarea
          ref={textareaRef}
          rows={3}
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          placeholder="Pour out a sweet thought or tiny win..."
          className="w-full px-3.5 py-2.5 rounded-2xl bg-white dark:bg-twilight-bg border-2 border-butter-300/70 dark:border-twilight-border text-xs font-semibold focus:outline-none focus:border-sakura-400 resize-none"
        />

        <button
          type="button"
          onClick={handleSaveNote}
          className="squish-btn w-full py-2.5 rounded-full bg-sakura-400 hover:bg-sakura-500 border-b-4 border-sakura-500 text-white font-display text-xs font-bold shadow-sm"
        >
          Save Note 💌
        </button>
      </section>

      {/* Scrapbook Filter + Feed */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-display text-xs font-bold uppercase tracking-wider text-cocoaSoft dark:text-twilight-muted">
            Scrapbook ({filteredEntries.length})
          </h2>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => onChangeFilter('all')}
              className={`px-2.5 py-0.5 rounded-full font-display text-[10.5px] font-bold ${
                journalFilter === 'all'
                  ? 'bg-sakura-400 text-white'
                  : 'bg-white dark:bg-twilight-card text-cocoaSoft'
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => onChangeFilter('starred')}
              className={`px-2.5 py-0.5 rounded-full font-display text-[10.5px] font-bold ${
                journalFilter === 'starred'
                  ? 'bg-butter-300 text-cocoa'
                  : 'bg-white dark:bg-twilight-card text-cocoaSoft'
              }`}
            >
              ★ Favs
            </button>
          </div>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="p-4 rounded-[24px] bg-white dark:bg-twilight-card border-2 border-dashed border-sakura-200 dark:border-twilight-border text-center text-xs font-bold text-cocoaSoft">
            No notes in this filter yet ✏️
          </div>
        ) : (
          filteredEntries.map((entry, idx) => {
            const m = MOODS.find((x) => x.id === entry.mood) || MOODS[0];
            const tint =
              idx % 2 === 0
                ? 'bg-white dark:bg-twilight-card border-sakura-200/80 dark:border-twilight-border'
                : 'bg-lavender-50 dark:bg-twilight-card border-lavender-200/80 dark:border-twilight-border';
            return (
              <article
                key={entry.id}
                className={`p-3.5 rounded-[24px] border-2 ${tint} shadow-sm space-y-2 relative`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-extrabold text-cocoaSoft dark:text-twilight-muted">
                    {entry.date}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-oat dark:bg-twilight-soft border border-sakura-200/70 dark:border-twilight-border font-display text-[10.5px] font-bold">
                      <MoodFace moodId={m.id} className="w-4 h-4" />
                      <span>{m.label}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleStar(entry.id)}
                      className="text-xs"
                      title="Favorite memory"
                    >
                      {entry.starred ? '⭐' : '☆'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(entry.id)}
                      className="text-[11px] font-bold text-cocoaSoft hover:text-sakura-500"
                      title="Delete note"
                    >
                      ✕
                    </button>
                  </div>
                </div>
                <p className="text-xs font-semibold leading-relaxed text-cocoa dark:text-twilight-text">
                  {entry.text}
                </p>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
}
