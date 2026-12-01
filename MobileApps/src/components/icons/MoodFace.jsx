const BG_MAP = {
  blooming: '#FFD6E0',
  sunny: '#FFF2B2',
  cloudy: '#E7DCFA',
  rainy: '#D7ECFA',
  sleepy: '#E0F5E6',
};

export default function MoodFace({ moodId = 'blooming', className = 'w-8 h-8' }) {
  const bg = BG_MAP[moodId] || '#FFD6E0';

  return (
    <svg className={className} viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="15" fill={bg} stroke="#FFFFFF" strokeWidth="2" />

      {moodId === 'blooming' && (
        <>
          <circle cx="13.5" cy="16" r="1.8" fill="#4A3548" />
          <circle cx="22.5" cy="16" r="1.8" fill="#4A3548" />
          <ellipse cx="10.5" cy="19" rx="2" ry="1.2" fill="#FF8FAB" />
          <ellipse cx="25.5" cy="19" rx="2" ry="1.2" fill="#FF8FAB" />
          <path
            d="M14.8 19.5C16.2 21.8 19.8 21.8 21.2 19.5"
            stroke="#4A3548"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M27 7L28 9.5L30.5 10.5L28 11.5L27 14L26 11.5L23.5 10.5L26 9.5Z" fill="#FF8FAB" />
        </>
      )}

      {moodId === 'sunny' && (
        <>
          <path
            d="M11.5 16.5C12.5 14.5 14.8 14.5 15.8 16.5"
            stroke="#4A3548"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M20.2 16.5C21.2 14.5 23.5 14.5 24.5 16.5"
            stroke="#4A3548"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <ellipse cx="10.5" cy="19.5" rx="2" ry="1.2" fill="#FF8FAB" />
          <ellipse cx="25.5" cy="19.5" rx="2" ry="1.2" fill="#FF8FAB" />
          <path
            d="M15 19.5C16.5 22 19.5 22 21 19.5"
            stroke="#4A3548"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </>
      )}

      {moodId === 'cloudy' && (
        <>
          <circle cx="13.5" cy="16.5" r="1.7" fill="#4A3548" />
          <circle cx="22.5" cy="16.5" r="1.7" fill="#4A3548" />
          <path d="M15 21H21" stroke="#4A3548" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}

      {moodId === 'rainy' && (
        <>
          <circle cx="13.5" cy="16.5" r="1.7" fill="#4A3548" />
          <circle cx="22.5" cy="16.5" r="1.7" fill="#4A3548" />
          <path
            d="M15 21.5C16.5 20 19.5 20 21 21.5"
            stroke="#4A3548"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="25" cy="21" r="1.6" fill="#6BB8F2" />
        </>
      )}

      {moodId !== 'blooming' && moodId !== 'sunny' && moodId !== 'cloudy' && moodId !== 'rainy' && (
        <>
          <path
            d="M11.5 16.5C12.5 18.2 14.8 18.2 15.8 16.5"
            stroke="#4A3548"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M20.2 16.5C21.2 18.2 23.5 18.2 24.5 16.5"
            stroke="#4A3548"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="18" cy="21" r="1.6" fill="#FF8FAB" />
        </>
      )}
    </svg>
  );
}
