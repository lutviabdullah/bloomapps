import { useState } from 'react';
import { QUEST_ICONS } from '../../data/bloomwellData';

export default function AddQuestModal({ onAddQuest, onNotify, onClose }) {
  const [pickedIcon, setPickedIcon] = useState(QUEST_ICONS[0]);
  const [label, setLabel] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = label.trim();
    if (!clean) {
      onNotify('Write a gentle habit first 🌱');
      return;
    }
    onAddQuest({ icon: pickedIcon, label: clean });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-lg font-bold">🌱 Add Daily Quest</h3>
        <button
          type="button"
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-sakura-100 dark:bg-twilight-soft font-bold text-xs"
        >
          ✕
        </button>
      </div>

      <div className="flex gap-2 mb-3">
        {QUEST_ICONS.map((ic) => (
          <button
            key={ic}
            type="button"
            onClick={() => setPickedIcon(ic)}
            className={`squish-btn w-9 h-9 rounded-2xl border-2 text-base flex items-center justify-center ${
              pickedIcon === ic
                ? 'bg-matcha-100 border-matcha-400 scale-105'
                : 'bg-white dark:bg-twilight-bg border-sakura-200 dark:border-twilight-border'
            }`}
          >
            {ic}
          </button>
        ))}
      </div>

      <input
        type="text"
        maxLength={42}
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        placeholder="e.g., Stretch for 5 minutes..."
        className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-twilight-bg border-2 border-matcha-200 dark:border-twilight-border text-xs font-bold focus:outline-none focus:border-matcha-400 mb-4"
        autoFocus
      />

      <button
        type="submit"
        className="squish-btn w-full py-3 rounded-full bg-matcha-400 border-b-4 border-matcha-500 text-white font-display text-xs font-bold"
      >
        Add to Garden 🌱
      </button>
    </form>
  );
}
