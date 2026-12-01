export const STORAGE_KEY = 'bloomwell_mobile_app_v1';

export const MOODS = [
  {
    id: 'blooming',
    label: 'Blooming',
    score: 5,
    quote: 'You are radiating soft sunshine today! Savor every tiny sparkle.',
  },
  {
    id: 'sunny',
    label: 'Sunny',
    score: 4,
    quote: 'Warm, bright, and steady. A lovely day to water your goals.',
  },
  {
    id: 'cloudy',
    label: 'Cloudy',
    score: 3,
    quote: 'Clouds still carry gentle rain. Take things slow and kind today.',
  },
  {
    id: 'rainy',
    label: 'Rainy',
    score: 2,
    quote: 'It is okay to feel tender. Bloomy is right here beside you.',
  },
  {
    id: 'sleepy',
    label: 'Sleepy',
    score: 2,
    quote: 'Your cozy battery needs rest. One deep breath at a time.',
  },
];

export const PAT_AFFIRMATIONS = [
  'You are doing better than you think 🌸',
  'Bloomy sends you a warm petal hug! 💕',
  'One tiny gentle step is plenty today 🌱',
  'Soft hearts grow strong roots ✨',
  'Remember to unclench your shoulders 🍵',
];

export const FOCUS_CHIPS = [
  { label: 'Calm Mind', icon: '🫧', bg: 'bg-lavender-100 dark:bg-lavender-400/20', filter: 'Anxiety' },
  { label: 'Better Sleep', icon: '🌙', bg: 'bg-butter-100 dark:bg-butter-300/20', filter: 'Sleep' },
  { label: 'Self-Love', icon: '🌷', bg: 'bg-sakura-100 dark:bg-sakura-400/20', filter: 'Self-Love' },
  { label: 'Gentle Focus', icon: '🍵', bg: 'bg-matcha-100 dark:bg-matcha-400/20', filter: 'Burnout' },
  { label: 'Stress Relief', icon: '☁️', bg: 'bg-sky-100 dark:bg-sky-400/20', filter: 'Burnout' },
];

export const SESSION_STYLES = [
  {
    label: 'Video Tea Chat',
    desc: 'Warm face-to-face cozy video',
    icon: '🫖',
    fmt: 'Video',
    bg: 'bg-sakura-100 dark:bg-sakura-400/20',
  },
  {
    label: 'Voice Walk',
    desc: 'Gentle audio while strolling',
    icon: '🎧',
    fmt: 'Audio',
    bg: 'bg-matcha-100 dark:bg-matcha-400/20',
  },
  {
    label: 'Cozy Text',
    desc: 'Sweet, unhurried messaging',
    icon: '💌',
    fmt: 'Chat',
    bg: 'bg-lavender-100 dark:bg-lavender-400/20',
  },
];

export const THERAPISTS = [
  {
    id: 't1',
    name: 'Dr. Hana Mori',
    credentials: 'PsyD · Gentle CBT',
    specialties: ['Anxiety', 'Sleep'],
    languages: ['English', 'Japanese'],
    rating: 5.0,
    reviews: 142,
    nextAvailable: 'Today, 4:30 PM',
    rate: '$85',
    bio: 'Soft-spoken mindfulness therapist helping busy hearts quiet racing worries and drift into deeper rest.',
    greeting: 'Hi sweetheart! Welcome in. Take a cozy breath—what is on your mind today?',
    avatar: { bg: '#FFE4EC', hair: '#4A3548', skin: '#FFE3D3', sweater: '#6EC48A', glasses: true },
  },
  {
    id: 't2',
    name: 'Milo Bennett',
    credentials: 'LCSW · Burnout Care',
    specialties: ['Burnout', 'Anxiety'],
    languages: ['English'],
    rating: 4.9,
    reviews: 98,
    nextAvailable: 'Today, 6:00 PM',
    rate: '$80',
    bio: 'Warm, tea-chat style sessions focused on gentle work boundaries, energy recovery, and easing perfectionism.',
    greeting: 'Hey there! Tea is ready. Let us unpack your day gently without any pressure.',
    avatar: { bg: '#E0F5E6', hair: '#7C5342', skin: '#F4CEB4', sweater: '#A78BFA', glasses: false },
  },
  {
    id: 't3',
    name: 'Dr. Nia Osei',
    credentials: 'PhD · Self-Compassion',
    specialties: ['Self-Love', 'Burnout'],
    languages: ['English', 'French'],
    rating: 5.0,
    reviews: 176,
    nextAvailable: 'Tomorrow, 10:00 AM',
    rate: '$95',
    bio: 'Guides you to replace harsh inner critics with warmth, joy, and unshakeable self-trust.',
    greeting: 'So glad to see you today! How can we be extra gentle with you right now?',
    avatar: { bg: '#EFE8FD', hair: '#312233', skin: '#B57B5E', sweater: '#FF8FAB', glasses: false },
  },
  {
    id: 't4',
    name: 'Sora Lindqvist',
    credentials: 'LMFT · Rest & Rhythm',
    specialties: ['Sleep', 'Self-Love', 'Anxiety'],
    languages: ['English', 'Swedish'],
    rating: 4.9,
    reviews: 89,
    nextAvailable: 'Today, 5:15 PM',
    rate: '$85',
    bio: 'Blends somatic grounding with cozy evening wind-down rituals for calmer nights and brighter mornings.',
    greeting: 'Welcome to our quiet space. Drop your shoulders—let us find your calm rhythm.',
    avatar: { bg: '#FFF9D9', hair: '#D9A066', skin: '#FFE9DC', sweater: '#9ADBB0', glasses: true },
  },
];

export const TIME_SLOTS = ['10:00 AM', '11:30 AM', '2:00 PM', '4:30 PM', '6:00 PM', '7:30 PM'];

export const JOURNAL_PROMPTS = [
  'One tiny win today:',
  'What made me smile:',
  'Letting go of...',
];

export const QUEST_ICONS = ['🌸', '🍵', '📖', '🧘', '🌿', '🚶'];

export const PLANT_LABELS = ['Tiny Sprout', 'Leafy Friend', 'Blush Bud', 'Full Smiling Bloom!'];

export function buildNext7Days() {
  const list = [];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const now = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    list.push({
      id: i,
      shortDay: i === 0 ? 'Today' : days[d.getDay()],
      dateNum: d.getDate(),
      month: months[d.getMonth()],
      full:
        i === 0
          ? `Today, ${months[d.getMonth()]} ${d.getDate()}`
          : `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`,
    });
  }
  return list;
}

export const DATES = buildNext7Days();

export function createDefaultState() {
  return {
    onboarded: false,
    screen: 'onboarding',
    nightMode: false,
    fullscreen: false,
    onboardingStep: 1,
    user: {
      name: 'Luna',
      vibe: 'blooming',
      focus: 'Calm Mind',
      sessionStyle: 'Video Tea Chat',
    },
    streak: 7,
    waterCups: 4,
    selectedMood: 'blooming',
    quests: [
      { id: 'q1', label: 'Sip a cozy glass of water', icon: '💧', done: true },
      { id: 'q2', label: 'Take 3 slow belly breaths', icon: '🌬️', done: false },
      { id: 'q3', label: 'Whisper 1 kind thought', icon: '💌', done: false },
    ],
    ecoHabits: [
      { id: 'e1', label: 'Used reusable bottle', co2: 0.3, icon: '🥤', done: true },
      { id: 'e2', label: 'Walked or cycled 15m', co2: 0.6, icon: '🚲', done: false },
      { id: 'e3', label: 'Plant-forward meal', co2: 0.8, icon: '🥗', done: false },
    ],
    favoriteTherapists: ['t1'],
    bookings: [
      {
        id: 'b1',
        therapistId: 't1',
        therapistName: 'Dr. Hana Mori',
        dateIdx: 0,
        dateLabel: DATES[0].full,
        time: '4:30 PM',
        format: 'Video',
        note: 'Evening wind-down check-in',
      },
    ],
    therapistSearch: '',
    therapistFilter: 'All',
    booking: {
      therapistId: 't1',
      dateIdx: 0,
      time: '6:00 PM',
      format: 'Video',
      note: '',
    },
    weeklyMoods: [
      { day: 'Mon', score: 3, mood: 'cloudy' },
      { day: 'Tue', score: 4, mood: 'sunny' },
      { day: 'Wed', score: 3, mood: 'cloudy' },
      { day: 'Thu', score: 2, mood: 'rainy' },
      { day: 'Fri', score: 4, mood: 'sunny' },
      { day: 'Sat', score: 5, mood: 'blooming' },
      { day: 'Today', score: 5, mood: 'blooming' },
    ],
    selectedChartDayIdx: 6,
    journalSticker: 'blooming',
    journalFilter: 'all',
    journalEntries: [
      {
        id: 'j1',
        date: 'Today · 9:15 AM',
        mood: 'blooming',
        starred: true,
        text: 'Made warm oat matcha and sat by the window for five quiet minutes before opening my laptop.',
      },
      {
        id: 'j2',
        date: 'Yesterday · 8:40 PM',
        mood: 'sunny',
        starred: false,
        text: 'Said no to an extra evening task without feeling guilty. My shoulders dropped instantly!',
      },
    ],
    sessionMessages: {},
  };
}

export function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

export function generateCompanionReply(userText, userName) {
  const lower = userText.toLowerCase();
  if (
    lower.includes('anxious') ||
    lower.includes('worr') ||
    lower.includes('stress') ||
    lower.includes('overwhelm')
  ) {
    return 'I hear how heavy that feels right now. Let’s slow everything down—try naming just one thing within reach that brings comfort. I’m right here with you 🌸';
  }
  if (
    lower.includes('tired') ||
    lower.includes('sleep') ||
    lower.includes('exhaust') ||
    lower.includes('burnout')
  ) {
    return 'Your body is asking for gentle rest, and that’s completely valid. What’s one small obligation we can soften or let go of tonight? 🌙';
  }
  if (
    lower.includes('win') ||
    lower.includes('happy') ||
    lower.includes('good') ||
    lower.includes('smile')
  ) {
    return 'Look at you blooming! Celebrating even tiny wins helps rewire your heart for joy. Tell me more about how that felt! ✨';
  }
  return `Thank you for sharing that with me, ${userName || 'friend'}. Take a soft breath—you don’t have to carry it all alone today 🍵`;
}
