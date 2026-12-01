import { useState } from 'react';

const FOCUS_OPTIONS = ['Calm Mind', 'Better Sleep', 'Self-Love', 'Gentle Focus', 'Stress Relief'];

export default function ProfileModal({
  user,
  nightMode,
  onToggleNightMode,
  onSaveProfile,
  onRevisitOnboarding,
  onResetApp,
  onClose,
}) {
  const [name, setName] = useState(user.name || '');
  const [focus, setFocus] = useState(user.focus || 'Calm Mind');

  const handleSave = () => {
    onSaveProfile({
      name: name.trim() || 'Luna',
      focus,
    });
    onClose();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-lg font-bold text-cocoa dark:text-twilight-text">
          🎀 Garden Settings
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-sakura-100 dark:bg-twilight-soft text-cocoa dark:text-twilight-text font-bold text-xs"
        >
          ✕
        </button>
      </div>

      <div className="space-y-3">
        <label className="block">
          <span className="font-display text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
            Your Name
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full px-3.5 py-2 rounded-2xl bg-white dark:bg-twilight-bg border-2 border-sakura-200 dark:border-twilight-border font-display text-sm font-semibold focus:outline-none focus:border-sakura-400"
          />
        </label>

        <label className="block">
          <span className="font-display text-xs font-bold text-cocoaSoft dark:text-twilight-muted">
            Weekly Focus
          </span>
          <select
            value={focus}
            onChange={(e) => setFocus(e.target.value)}
            className="mt-1 w-full px-3.5 py-2 rounded-2xl bg-white dark:bg-twilight-bg border-2 border-sakura-200 dark:border-twilight-border font-display text-sm font-semibold focus:outline-none focus:border-sakura-400"
          >
            {FOCUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <div className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-twilight-bg border-2 border-lavender-200 dark:border-twilight-border">
          <span className="font-display text-xs font-bold">🌙 Cozy Night Mode</span>
          <button
            type="button"
            onClick={onToggleNightMode}
            className={`squish-btn px-3 py-1 rounded-full font-display text-xs font-bold ${
              nightMode ? 'bg-lavender-400 text-white' : 'bg-butter-200 text-cocoa'
            }`}
          >
            {nightMode ? 'On' : 'Off'}
          </button>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="squish-btn w-full py-3 rounded-full bg-sakura-400 hover:bg-sakura-500 border-b-4 border-sakura-500 text-white font-display text-xs font-bold"
        >
          Save Changes ✨
        </button>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={onRevisitOnboarding}
            className="squish-btn py-2.5 rounded-full bg-lavender-100 dark:bg-twilight-soft font-display text-xs font-bold text-cocoa dark:text-twilight-text"
          >
            Revisit Welcome
          </button>
          <button
            type="button"
            onClick={onResetApp}
            className="squish-btn py-2.5 rounded-full bg-sakura-50 dark:bg-twilight-bg border border-sakura-200 dark:border-twilight-border font-display text-xs font-bold text-sakura-500"
          >
            Reset Data
          </button>
        </div>
      </div>
    </div>
  );
}
