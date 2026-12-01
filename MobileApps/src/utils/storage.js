import { STORAGE_KEY, createDefaultState } from '../data/bloomwellData';

export function loadState() {
  const defaults = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    const merged = {
      ...defaults,
      ...parsed,
      user: {
        ...defaults.user,
        ...(parsed.user || {}),
      },
      booking: {
        ...defaults.booking,
        ...(parsed.booking || {}),
      },
    };
    if (merged.onboarded && merged.screen === 'onboarding') {
      merged.screen = 'home';
    }
    return merged;
  } catch {
    return defaults;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
