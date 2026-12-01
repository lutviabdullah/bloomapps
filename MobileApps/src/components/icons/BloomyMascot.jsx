const PETAL_COLORS = {
  blooming: ['#FFD6E0', '#FF8FAB'],
  sunny: ['#FFF2B2', '#FFD6E0'],
  cloudy: ['#E7DCFA', '#D3C2F7'],
  rainy: ['#D4EBF9', '#C9B3F5'],
  sleepy: ['#E7DCFA', '#FFD6E0'],
};

export default function BloomyMascot({ moodId = 'blooming', className = 'w-20 h-20' }) {
  const [p1, p2] = PETAL_COLORS[moodId] || PETAL_COLORS.blooming;

  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" aria-label="Bloomy Mascot">
      <circle cx="50" cy="22" r="16" fill={p1} />
      <circle cx="74" cy="36" r="16" fill={p2} />
      <circle cx="74" cy="64" r="16" fill={p1} />
      <circle cx="50" cy="78" r="16" fill={p2} />
      <circle cx="26" cy="64" r="16" fill={p1} />
      <circle cx="26" cy="36" r="16" fill={p2} />
      <circle cx="50" cy="50" r="21" fill="#FFF2B2" stroke="#FFFFFF" strokeWidth="2.5" />

      {moodId === 'blooming' && (
        <>
          <circle cx="42" cy="48" r="3.4" fill="#4A3548" />
          <circle cx="40.8" cy="46.8" r="1.2" fill="#FFFFFF" />
          <circle cx="58" cy="48" r="3.4" fill="#4A3548" />
          <circle cx="56.8" cy="46.8" r="1.2" fill="#FFFFFF" />
          <ellipse cx="36" cy="53" rx="3.8" ry="2.2" fill="#FF8FAB" opacity="0.75" />
          <ellipse cx="64" cy="53" rx="3.8" ry="2.2" fill="#FF8FAB" opacity="0.75" />
          <path
            d="M45 53.5C47 57 53 57 55 53.5"
            stroke="#4A3548"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M80 20L82 25L87 27L82 29L80 34L78 29L73 27L78 25Z" fill="#FFE27A" />
        </>
      )}

      {moodId === 'sunny' && (
        <>
          <path
            d="M38.5 49C40 46 43.5 46 45 49"
            stroke="#4A3548"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M55 49C56.5 46 60 46 61.5 49"
            stroke="#4A3548"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="36" cy="53.5" rx="4" ry="2.3" fill="#FF8FAB" opacity="0.8" />
          <ellipse cx="64" cy="53.5" rx="4" ry="2.3" fill="#FF8FAB" opacity="0.8" />
          <path
            d="M44 53C46.5 58 53.5 58 56 53Z"
            fill="#FF8FAB"
            stroke="#4A3548"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </>
      )}

      {moodId === 'cloudy' && (
        <>
          <circle cx="42" cy="49" r="3" fill="#4A3548" />
          <circle cx="41" cy="48" r="1" fill="#FFFFFF" />
          <circle cx="58" cy="49" r="3" fill="#4A3548" />
          <circle cx="57" cy="48" r="1" fill="#FFFFFF" />
          <ellipse cx="36.5" cy="53.5" rx="3.3" ry="1.9" fill="#FF8FAB" opacity="0.5" />
          <ellipse cx="63.5" cy="53.5" rx="3.3" ry="1.9" fill="#FF8FAB" opacity="0.5" />
          <path
            d="M46 55.5Q50 53.5 54 55.5"
            stroke="#4A3548"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}

      {moodId === 'rainy' && (
        <>
          <circle cx="42" cy="49" r="3" fill="#4A3548" />
          <circle cx="41" cy="48" r="1" fill="#FFFFFF" />
          <circle cx="58" cy="49" r="3" fill="#4A3548" />
          <circle cx="57" cy="48" r="1" fill="#FFFFFF" />
          <path
            d="M36 55C36 55 33.5 58.2 33.5 59.5C33.5 60.9 34.6 62 36 62C37.4 62 38.5 60.9 38.5 59.5C38.5 58.2 36 55 36 55Z"
            fill="#8CCBFF"
          />
          <path
            d="M46 56.5C47.8 54.5 52.2 54.5 54 56.5"
            stroke="#4A3548"
            strokeWidth="2.3"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}

      {moodId !== 'blooming' && moodId !== 'sunny' && moodId !== 'cloudy' && moodId !== 'rainy' && (
        <>
          <path
            d="M38.5 49.5C40 52 43.5 52 45 49.5"
            stroke="#4A3548"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M55 49.5C56.5 52 60 52 61.5 49.5"
            stroke="#4A3548"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="36" cy="54" rx="3.5" ry="2" fill="#FF8FAB" opacity="0.6" />
          <ellipse cx="64" cy="54" rx="3.5" ry="2" fill="#FF8FAB" opacity="0.6" />
          <circle cx="50" cy="56" r="2.4" fill="#FF8FAB" stroke="#4A3548" strokeWidth="1.8" />
          <text x="75" y="30" fontFamily="Fredoka, sans-serif" fontSize="11" fontWeight="700" fill="#A78BFA">
            zZ
          </text>
        </>
      )}
    </svg>
  );
}
