export type Mood = 'idle' | 'happy' | 'sad' | 'talk'

/** Bars, the snow leopard: Lingobars' own mascot. */
export function Mascot({ mood = 'idle', size = 120, className = '' }: { mood?: Mood; size?: number; className?: string }) {
  const eyes =
    mood === 'happy' ? (
      <g fill="none" stroke="#2b3240" strokeWidth="3.4" strokeLinecap="round">
        <path d="M37 60q7-8 14 0" />
        <path d="M69 60q7-8 14 0" />
      </g>
    ) : (
      <g>
        <ellipse cx="44" cy="60" rx="8" ry={mood === 'sad' ? 6.5 : 8.5} fill="#cfeedd" />
        <ellipse cx="76" cy="60" rx="8" ry={mood === 'sad' ? 6.5 : 8.5} fill="#cfeedd" />
        <circle cx="45" cy={mood === 'sad' ? 63 : 61} r="4.6" fill="#1f2633" />
        <circle cx="77" cy={mood === 'sad' ? 63 : 61} r="4.6" fill="#1f2633" />
        <circle cx="46.6" cy={mood === 'sad' ? 61.4 : 59} r="1.6" fill="#fff" />
        <circle cx="78.6" cy={mood === 'sad' ? 61.4 : 59} r="1.6" fill="#fff" />
        {mood === 'sad' && (
          <g stroke="#2b3240" strokeWidth="3" strokeLinecap="round">
            <path d="M35 52l14 4" />
            <path d="M85 52l-14 4" />
          </g>
        )}
      </g>
    )
  const mouth =
    mood === 'happy' || mood === 'talk' ? (
      <path d="M52 82q8 11 16 0z" fill="#b2394a" stroke="#2b3240" strokeWidth="2.4" strokeLinejoin="round" />
    ) : mood === 'sad' ? (
      <path d="M53 86q7-6 14 0" fill="none" stroke="#2b3240" strokeWidth="2.6" strokeLinecap="round" />
    ) : (
      <path d="M52 81q4 4 8 0q4 4 8 0" fill="none" stroke="#2b3240" strokeWidth="2.6" strokeLinecap="round" />
    )
  return (
    <svg className={`mascot ${mood} ${className}`} width={size} height={size} viewBox="0 0 120 120" role="img" aria-label="Bars">
      {/* tail */}
      <path d="M92 112c18 2 26-12 18-24" fill="none" stroke="#dfe5ec" strokeWidth="11" strokeLinecap="round" />
      <g fill="#3a4354">
        <circle cx="104" cy="104" r="2.4" />
        <circle cx="110" cy="94" r="2.2" />
      </g>
      {/* body + scarf */}
      <path d="M26 120c0-22 15-32 34-32s34 10 34 32z" fill="#eef1f5" />
      <path d="M30 96c18 9 42 9 60 0l3 9c-21 10-45 10-66 0z" fill="#12a4a0" />
      <path d="M74 101l8 16-10 1-4-15z" fill="#0d8582" />
      {/* ears */}
      <circle cx="27" cy="33" r="13" fill="#e4e9ef" />
      <circle cx="93" cy="33" r="13" fill="#e4e9ef" />
      <circle cx="28" cy="34" r="7" fill="#f3c3c9" />
      <circle cx="92" cy="34" r="7" fill="#f3c3c9" />
      {/* head */}
      <ellipse cx="60" cy="62" rx="42" ry="37" fill="#f4f6f9" />
      <path d="M18 66c4 20 20 32 42 32s38-12 42-32c-8 12-24 18-42 18S26 78 18 66z" fill="#e1e7ee" />
      {/* rosettes */}
      <g fill="none" stroke="#3a4354" strokeWidth="2.6" strokeLinecap="round">
        <path d="M52 34a5 5 0 1 1 7 6" />
        <path d="M64 30a4 4 0 1 1 5 5" />
        <path d="M58 44a3 3 0 1 1 5 2" />
        <path d="M28 54a5 5 0 1 1 3 8" />
        <path d="M92 54a5 5 0 1 0-3 8" />
        <path d="M30 72a3.5 3.5 0 1 1 5 4" />
        <path d="M90 72a3.5 3.5 0 1 0-5 4" />
      </g>
      <g fill="#3a4354">
        <circle cx="42" cy="38" r="2" />
        <circle cx="78" cy="38" r="2" />
        <circle cx="36" cy="44" r="1.6" />
        <circle cx="84" cy="44" r="1.6" />
      </g>
      {eyes}
      {/* muzzle */}
      <ellipse cx="60" cy="78" rx="16" ry="11" fill="#fff" />
      <path d="M54 71h12q2 0 1 2l-5 4q-2 1.5-4 0l-5-4q-1-2 1-2z" fill="#e48b98" />
      {mouth}
      <g fill="#c6ced8">
        <circle cx="49" cy="79" r="1.1" />
        <circle cx="46" cy="76" r="1.1" />
        <circle cx="71" cy="79" r="1.1" />
        <circle cx="74" cy="76" r="1.1" />
      </g>
      {mood === 'happy' && (
        <g fill="#f6a5b0" opacity=".7">
          <ellipse cx="34" cy="72" rx="6" ry="3.6" />
          <ellipse cx="86" cy="72" rx="6" ry="3.6" />
        </g>
      )}
    </svg>
  )
}
