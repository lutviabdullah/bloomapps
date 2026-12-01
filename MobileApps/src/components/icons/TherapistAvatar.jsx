export default function TherapistAvatar({ avatar, className = 'w-14 h-14' }) {
  return (
    <svg className={`${className} shrink-0`} viewBox="0 0 64 64" fill="none">
      <rect width="64" height="64" rx="22" fill={avatar.bg} />
      <circle cx="32" cy="27" r="16" fill={avatar.hair} />
      <path d="M14 58C15 47 22 43 32 43C42 43 49 47 50 58" fill={avatar.sweater} />
      <circle cx="32" cy="30" r="12.5" fill={avatar.skin} />
      <path
        d="M19.5 27C21 19 27 16.5 33 17C39 17.5 43.5 21 44.5 27C41 24 37 22.5 32 22.5C27 22.5 23 24 19.5 27Z"
        fill={avatar.hair}
      />
      <circle cx="41.5" cy="21.5" r="3" fill="#FFD6E0" />
      <circle cx="41.5" cy="21.5" r="1.2" fill="#FFF2B2" />
      <circle cx="27.5" cy="30.5" r="1.6" fill="#4A3548" />
      <circle cx="36.5" cy="30.5" r="1.6" fill="#4A3548" />
      {avatar.glasses && (
        <>
          <circle cx="27.5" cy="30.5" r="4.2" stroke="#4A3548" strokeWidth="1.3" />
          <circle cx="36.5" cy="30.5" r="4.2" stroke="#4A3548" strokeWidth="1.3" />
          <line x1="31.7" y1="30.5" x2="32.3" y2="30.5" stroke="#4A3548" strokeWidth="1.3" />
        </>
      )}
      <ellipse cx="24" cy="33.5" rx="2.2" ry="1.2" fill="#FF8FAB" opacity="0.65" />
      <ellipse cx="40" cy="33.5" rx="2.2" ry="1.2" fill="#FF8FAB" opacity="0.65" />
      <path d="M29 35C30.5 37 33.5 37 35 35" stroke="#4A3548" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
