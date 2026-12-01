export default function PottedPlant({ stage = 0 }) {
  const clamped = Math.max(0, Math.min(3, stage));

  return (
    <svg className="w-24 h-24 shrink-0" viewBox="0 0 100 100" fill="none" aria-label="Growable Potted Plant">
      {clamped === 0 && (
        <>
          <path d="M50 66V54" stroke="#6EC48A" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M50 56C43 55 40 49 44 46C47 44 50 49 50 56Z" fill="#9ADBB0" />
          <path d="M50 56C57 55 60 49 56 46C53 44 50 49 50 56Z" fill="#6EC48A" />
        </>
      )}

      {clamped === 1 && (
        <>
          <path d="M50 66V42" stroke="#4EA86C" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M50 57C39 56 34 48 39 44C44 41 49 48 50 57Z" fill="#9ADBB0" />
          <path d="M50 53C61 52 66 44 61 40C56 37 51 44 50 53Z" fill="#6EC48A" />
          <circle cx="50" cy="40" r="4.5" fill="#CBEAD3" />
        </>
      )}

      {clamped === 2 && (
        <>
          <path d="M50 66V36" stroke="#4EA86C" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 58C38 57 33 49 38 45C43 42 49 49 50 58Z" fill="#9ADBB0" />
          <path d="M50 54C62 53 67 45 62 41C57 38 51 45 50 54Z" fill="#6EC48A" />
          <ellipse cx="50" cy="31" rx="9" ry="11" fill="#FFD6E0" />
          <path d="M44 35C44 29 50 23 50 23C50 23 56 29 56 35C54 39 46 39 44 35Z" fill="#FF8FAB" />
          <path d="M68 24L69.5 27.5L73 29L69.5 30.5L68 34L66.5 30.5L63 29L66.5 27.5Z" fill="#FFE27A" />
        </>
      )}

      {clamped === 3 && (
        <>
          <path d="M50 66V40" stroke="#4EA86C" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M50 59C37 58 32 50 37 46C42 43 49 50 50 59Z" fill="#9ADBB0" />
          <path d="M50 55C63 54 68 46 63 42C58 39 51 46 50 55Z" fill="#6EC48A" />
          <g className="animate-float" style={{ transformOrigin: '50px 28px' }}>
            <circle cx="50" cy="14" r="8.5" fill="#FFD6E0" />
            <circle cx="62" cy="21" r="8.5" fill="#FF8FAB" />
            <circle cx="62" cy="35" r="8.5" fill="#FFD6E0" />
            <circle cx="50" cy="42" r="8.5" fill="#FF8FAB" />
            <circle cx="38" cy="35" r="8.5" fill="#FFD6E0" />
            <circle cx="38" cy="21" r="8.5" fill="#FF8FAB" />
            <circle cx="50" cy="28" r="11" fill="#FFF2B2" stroke="#FFFFFF" strokeWidth="1.8" />
            <circle cx="46" cy="27" r="1.6" fill="#4A3548" />
            <circle cx="54" cy="27" r="1.6" fill="#4A3548" />
            <ellipse cx="43.2" cy="29.5" rx="1.8" ry="1" fill="#FF8FAB" />
            <ellipse cx="56.8" cy="29.5" rx="1.8" ry="1" fill="#FF8FAB" />
            <path
              d="M47.2 30C48.5 32 51.5 32 52.8 30"
              stroke="#4A3548"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
          <path d="M22 18L23.5 21.5L27 23L23.5 24.5L22 28L20.5 24.5L17 23L20.5 21.5Z" fill="#FFE27A" />
          <path d="M77 14L78.5 17.5L82 19L78.5 20.5L77 24L75.5 20.5L72 19L75.5 17.5Z" fill="#A78BFA" />
        </>
      )}

      <ellipse cx="50" cy="67" rx="19" ry="4.5" fill="#8C675B" />
      <path d="M31 67H69L64 89C63.5 91.5 61.5 93 59 93H41C38.5 93 36.5 91.5 36 89L31 67Z" fill="#FFB3C6" />
      <rect x="28" y="63" width="44" height="8" rx="4" fill="#FFD6E0" />
      <circle cx="44" cy="79" r="1.5" fill="#4A3548" />
      <circle cx="56" cy="79" r="1.5" fill="#4A3548" />
      <path d="M47.5 81.5C48.8 83 51.2 83 52.5 81.5" stroke="#4A3548" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
