import { useCallback, useEffect, useRef, useState } from 'react';
import { playSoftChime } from '../../utils/audio';
import BloomyMascot from '../icons/BloomyMascot';

const BREATH_MODES = [
  { id: '478', label: '4-7-8', totalSeconds: 76 },
  { id: '60s', label: '60s Reset', totalSeconds: 60 },
  { id: 'box', label: 'Box 4-4', totalSeconds: 64 },
];

function getBreathSteps(mode) {
  if (mode === '478') {
    return [
      { phase: 'inhale', label: 'Inhale gently...', dur: 4, freq: 528 },
      { phase: 'hold', label: 'Hold softly...', dur: 7, freq: 594 },
      { phase: 'exhale', label: 'Exhale slowly...', dur: 8, freq: 396 },
    ];
  }
  if (mode === 'box') {
    return [
      { phase: 'inhale', label: 'Breathe in...', dur: 4, freq: 528 },
      { phase: 'hold', label: 'Hold gently...', dur: 4, freq: 594 },
      { phase: 'exhale', label: 'Breathe out...', dur: 4, freq: 396 },
      { phase: 'hold', label: 'Rest softly...', dur: 4, freq: 440 },
    ];
  }
  return [
    { phase: 'inhale', label: 'Breathe in...', dur: 4, freq: 528 },
    { phase: 'hold', label: 'Cozy pause...', dur: 2, freq: 594 },
    { phase: 'exhale', label: 'Breathe out...', dur: 4, freq: 396 },
  ];
}

function getInitialSeconds(mode) {
  return BREATH_MODES.find((m) => m.id === mode)?.totalSeconds ?? 76;
}

export default function BreathingModal({ onComplete, onClose }) {
  const [mode, setMode] = useState('478');
  const [soundOn, setSoundOn] = useState(true);
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState('idle');
  const [phaseLabel, setPhaseLabel] = useState('Tap Start to bloom');
  const [secondsLeft, setSecondsLeft] = useState(76);
  const [phaseLeft, setPhaseLeft] = useState(0);

  const soundOnRef = useRef(soundOn);
  const intervalRef = useRef(null);
  const stepIdxRef = useRef(0);
  const elapsedRef = useRef(0);
  const secondsRef = useRef(76);

  useEffect(() => {
    soundOnRef.current = soundOn;
  }, [soundOn]);

  const stopTimer = useCallback((targetMode) => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    const nextTotal = getInitialSeconds(targetMode);
    stepIdxRef.current = 0;
    elapsedRef.current = 0;
    secondsRef.current = nextTotal;
    setRunning(false);
    setPhase('idle');
    setPhaseLabel('Tap Start to bloom');
    setSecondsLeft(nextTotal);
    setPhaseLeft(0);
  }, []);

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    stopTimer(nextMode);
  };

  const handleToggleStart = () => {
    if (running) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setRunning(false);
      setPhaseLabel('Paused softly');
      return;
    }

    const steps = getBreathSteps(mode);
    stepIdxRef.current = 0;
    elapsedRef.current = 0;
    if (secondsRef.current <= 0) {
      secondsRef.current = getInitialSeconds(mode);
    }

    setRunning(true);
    setPhase(steps[0].phase);
    setPhaseLabel(steps[0].label);
    setPhaseLeft(steps[0].dur);
    setSecondsLeft(secondsRef.current);
    playSoftChime(steps[0].freq, soundOnRef.current);

    intervalRef.current = setInterval(() => {
      secondsRef.current -= 1;
      elapsedRef.current += 1;

      if (secondsRef.current <= 0) {
        playSoftChime(660, soundOnRef.current);
        stopTimer(mode);
        onComplete();
        return;
      }

      const currentSteps = getBreathSteps(mode);
      if (elapsedRef.current >= currentSteps[stepIdxRef.current].dur) {
        stepIdxRef.current = (stepIdxRef.current + 1) % currentSteps.length;
        elapsedRef.current = 0;
        const nextStep = currentSteps[stepIdxRef.current];
        setPhase(nextStep.phase);
        setPhaseLabel(nextStep.label);
        playSoftChime(nextStep.freq, soundOnRef.current);
      }

      setSecondsLeft(secondsRef.current);
      setPhaseLeft(currentSteps[stepIdxRef.current].dur - elapsedRef.current);
    }, 1000);
  };

  return (
    <div className="text-center">
      <div className="flex items-center justify-between mb-3">
        <span className="font-display text-sm font-bold text-cocoa dark:text-twilight-text">
          🌸 Breathe with Bloomy
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSoundOn((prev) => !prev)}
            className="px-2.5 py-1 rounded-full bg-lavender-100 dark:bg-twilight-soft text-[10.5px] font-display font-bold"
          >
            {soundOn ? '🔔 Chime On' : '🔕 Muted'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-sakura-100 dark:bg-twilight-soft text-cocoa dark:text-twilight-text font-bold text-xs"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="inline-flex p-1 rounded-full bg-sakura-50 dark:bg-twilight-bg border border-sakura-200 dark:border-twilight-border mb-5">
        {BREATH_MODES.map((bm) => (
          <button
            key={bm.id}
            type="button"
            onClick={() => handleModeSwitch(bm.id)}
            className={`px-3 py-1 rounded-full font-display text-xs font-bold transition ${
              mode === bm.id
                ? 'bg-sakura-400 text-white'
                : 'text-cocoaSoft dark:text-twilight-muted'
            }`}
          >
            {bm.label}
          </button>
        ))}
      </div>

      <div className="relative w-36 h-36 mx-auto flex items-center justify-center mb-4">
        <div className="absolute inset-0 rounded-full bg-sakura-100/70 dark:bg-sakura-400/15" />
        <div className={`breath-flower ${phase}`}>
          <BloomyMascot moodId="blooming" className="w-24 h-24" />
        </div>
      </div>

      <div className="font-display text-lg font-bold text-cocoa dark:text-twilight-text">
        {phaseLabel}
      </div>
      <div className="text-xs font-bold text-cocoaSoft dark:text-twilight-muted mt-0.5 mb-5">
        {running ? `${phaseLeft}s · ${secondsLeft}s remaining` : `${secondsLeft}s session`}
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => stopTimer(mode)}
          className="squish-btn px-4 py-3 rounded-full bg-lavender-100 dark:bg-twilight-soft border-b-4 border-lavender-200 dark:border-twilight-border font-display text-xs font-bold text-cocoa dark:text-twilight-text"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={handleToggleStart}
          className="squish-btn flex-1 py-3 rounded-full bg-matcha-400 hover:bg-matcha-500 border-b-4 border-matcha-500 text-white font-display text-sm font-bold shadow-sm"
        >
          {running ? 'Pause' : 'Start'}
        </button>
      </div>
    </div>
  );
}
