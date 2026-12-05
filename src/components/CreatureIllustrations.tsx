import type { CreatureSpecies } from '../utils/universeData';

interface CreatureArtworkProps {
  species: CreatureSpecies;
  className?: string;
}

export function CreatureArtwork({ species, className = 'w-28 h-28' }: CreatureArtworkProps) {
  switch (species) {
    case 'calico-cat':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Soft swaying tail */}
          <path
            d="M84 88 C102 86 108 68 98 58"
            fill="none"
            stroke="#f6efe6"
            strokeWidth="7"
            strokeLinecap="round"
            className="animate-tail-sway"
          />
          <path
            d="M96 63 C101 60 102 57 98 58"
            fill="none"
            stroke="#d99eb4"
            strokeWidth="7"
            strokeLinecap="round"
            className="animate-tail-sway"
          />
          {/* Body */}
          <ellipse cx="60" cy="82" rx="25" ry="21" fill="#f6efe6" />
          {/* Calico patches */}
          <path d="M40 76 C48 70 55 77 49 88 C42 90 36 84 40 76Z" fill="#e3b5c8" opacity="0.88" />
          <path d="M68 74 C78 72 84 83 76 92 C69 92 65 82 68 74Z" fill="#b8a5e3" opacity="0.72" />
          {/* Head */}
          <circle cx="58" cy="52" r="21" fill="#f6efe6" />
          {/* Ears */}
          <path d="M39 42 L37 22 L52 33 Z" fill="#f6efe6" />
          <path d="M41 39 L40 26 L49 34 Z" fill="#e3b5c8" opacity="0.75" />
          <path d="M77 42 L79 22 L64 33 Z" fill="#b8a5e3" opacity="0.85" />
          <path d="M75 39 L76 27 L67 34 Z" fill="#e3b5c8" opacity="0.65" />
          {/* Forehead patch */}
          <path d="M58 31 C67 31 75 38 76 46 C69 44 63 39 58 31Z" fill="#d99eb4" opacity="0.75" />
          {/* Gentle eyes */}
          <circle cx="50" cy="52" r="2.6" fill="#231c35" />
          <circle cx="66" cy="52" r="2.6" fill="#231c35" />
          <circle cx="49" cy="51" r="0.9" fill="#ffffff" />
          <circle cx="65" cy="51" r="0.9" fill="#ffffff" />
          {/* Cheeks, nose, smile */}
          <ellipse cx="44" cy="57" rx="3.4" ry="2" fill="#e3b5c8" opacity="0.65" />
          <ellipse cx="72" cy="57" rx="3.4" ry="2" fill="#e3b5c8" opacity="0.65" />
          <path d="M56.5 55 L59.5 55 L58 57 Z" fill="#d99eb4" />
          <path
            d="M54 58.5 Q58 61.5 58 57.5 Q58 61.5 62 58.5"
            fill="none"
            stroke="#3a2f52"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Whiskers */}
          <path d="M35 53 L43 54 M34 57 L43 56" stroke="#8e82a8" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M81 53 L73 54 M82 57 L73 56" stroke="#8e82a8" strokeWidth="1.1" strokeLinecap="round" />
          {/* Little collar & moon charm */}
          <path d="M44 69 Q58 74 72 69" fill="none" stroke="#b8a5e3" strokeWidth="3" strokeLinecap="round" />
          <circle cx="58" cy="74" r="3" fill="#f3d8a3" />
          {/* Paws */}
          <ellipse cx="49" cy="99" rx="5.5" ry="3.5" fill="#f6efe6" stroke="#d7dce8" strokeWidth="0.8" />
          <ellipse cx="67" cy="99" rx="5.5" ry="3.5" fill="#f6efe6" stroke="#d7dce8" strokeWidth="0.8" />
        </svg>
      );

    case 'midnight-cat':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Curled tail */}
          <path
            d="M82 90 C102 92 104 72 88 68"
            fill="none"
            stroke="#2a2f57"
            strokeWidth="7.5"
            strokeLinecap="round"
            className="animate-tail-sway"
          />
          {/* Body */}
          <ellipse cx="60" cy="83" rx="26" ry="19" fill="#23274a" stroke="#b8a5e3" strokeWidth="1.2" />
          {/* Starlight speckle on chest */}
          <path d="M59 75 l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3Z" fill="#f6efe6" opacity="0.85" />
          {/* Head */}
          <circle cx="58" cy="54" r="20" fill="#23274a" stroke="#b8a5e3" strokeWidth="1.2" />
          {/* Ears */}
          <path d="M40 44 L38 23 L52 35 Z" fill="#23274a" stroke="#b8a5e3" strokeWidth="1.2" />
          <path d="M42 40 L41 28 L49 35 Z" fill="#e3b5c8" opacity="0.55" />
          <path d="M76 44 L78 23 L64 35 Z" fill="#23274a" stroke="#b8a5e3" strokeWidth="1.2" />
          <path d="M74 40 L75 28 L67 35 Z" fill="#e3b5c8" opacity="0.55" />
          {/* Cozy happy crescent eyes */}
          <path d="M46 53 Q50 49 54 53" fill="none" stroke="#f6efe6" strokeWidth="2" strokeLinecap="round" />
          <path d="M62 53 Q66 49 70 53" fill="none" stroke="#f6efe6" strokeWidth="2" strokeLinecap="round" />
          {/* Cheeks & nose */}
          <ellipse cx="44" cy="58" rx="3.2" ry="1.8" fill="#e3b5c8" opacity="0.5" />
          <ellipse cx="72" cy="58" rx="3.2" ry="1.8" fill="#e3b5c8" opacity="0.5" />
          <path d="M56.5 56 L59.5 56 L58 58 Z" fill="#e3b5c8" />
          <path d="M55 59.5 Q58 62 61 59.5" fill="none" stroke="#d7dce8" strokeWidth="1.2" strokeLinecap="round" />
          {/* Whiskers */}
          <path d="M35 54 L43 55 M34 58 L43 57" stroke="#b8a5e3" strokeWidth="1" opacity="0.7" strokeLinecap="round" />
          <path d="M81 54 L73 55 M82 58 L73 57" stroke="#b8a5e3" strokeWidth="1" opacity="0.7" strokeLinecap="round" />
          {/* Front tucked paws */}
          <ellipse cx="50" cy="97" rx="5" ry="3.2" fill="#2d325e" stroke="#b8a5e3" strokeWidth="0.9" />
          <ellipse cx="66" cy="97" rx="5" ry="3.2" fill="#2d325e" stroke="#b8a5e3" strokeWidth="0.9" />
        </svg>
      );

    case 'flower-snake':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Flower stem & leaves */}
          <path d="M62 104 Q60 72 62 42" fill="none" stroke="#7fb39c" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M61 84 C47 76 41 84 48 92 C54 94 59 89 61 84Z" fill="#7fb39c" opacity="0.9" />
          <path d="M62 72 C76 64 83 72 75 80 C69 82 64 77 62 72Z" fill="#92c4ad" opacity="0.9" />

          {/* Back coil behind stem */}
          <path
            d="M36 86 C36 68 84 68 84 82"
            fill="none"
            stroke="#8bbca8"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Moonflower blossom at top */}
          <g transform="translate(62, 34)">
            <ellipse cx="0" cy="-14" rx="8" ry="12" fill="#f6efe6" opacity="0.95" />
            <ellipse cx="13" cy="-4" rx="12" ry="8" fill="#e3b5c8" opacity="0.88" />
            <ellipse cx="9" cy="11" rx="9" ry="11" fill="#b8a5e3" opacity="0.86" />
            <ellipse cx="-9" cy="11" rx="9" ry="11" fill="#b8a5e3" opacity="0.86" />
            <ellipse cx="-13" cy="-4" rx="12" ry="8" fill="#e3b5c8" opacity="0.88" />
            <circle cx="0" cy="0" r="7.5" fill="#f4d8a1" />
            <circle cx="-2" cy="-2" r="1.5" fill="#fff9ea" />
          </g>

          {/* Cute snake body curled gently in front of stem */}
          <path
            d="M84 82 C84 98 36 98 36 84 C36 74 52 72 64 62 C72 55 78 48 72 44"
            fill="none"
            stroke="#a8d5c2"
            strokeWidth="10.5"
            strokeLinecap="round"
          />
          {/* Subtle pastel lavender spots along coils */}
          <circle cx="48" cy="92" r="2.2" fill="#b8a5e3" opacity="0.7" />
          <circle cx="62" cy="94" r="2.4" fill="#e3b5c8" opacity="0.7" />
          <circle cx="75" cy="90" r="2.1" fill="#b8a5e3" opacity="0.7" />

          {/* Cute rounded snake head resting near the bloom */}
          <g transform="translate(74, 43)">
            <ellipse cx="0" cy="0" rx="11.5" ry="9" fill="#a8d5c2" stroke="#78a995" strokeWidth="1" />
            <circle cx="-3.5" cy="-1.5" r="2.1" fill="#231c35" />
            <circle cx="4.5" cy="-1.5" r="2.1" fill="#231c35" />
            <circle cx="-4.2" cy="-2.2" r="0.75" fill="#ffffff" />
            <circle cx="3.8" cy="-2.2" r="0.75" fill="#ffffff" />
            <ellipse cx="-6.5" cy="2" rx="2.4" ry="1.4" fill="#e3b5c8" opacity="0.75" />
            <ellipse cx="6.5" cy="2" rx="2.4" ry="1.4" fill="#e3b5c8" opacity="0.75" />
            <path d="M-2.5 3 Q0.5 5 3.5 3" fill="none" stroke="#2f4a3f" strokeWidth="1.2" strokeLinecap="round" />
            {/* Tiny cute forked tongue */}
            <path d="M1 6.5 L1 10 M1 9.5 L-1 11.5 M1 9.5 L3 11.5" fill="none" stroke="#e3b5c8" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'butterfly':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <g transform="translate(60, 60)">
            <g className="animate-butterfly-drift">
              <g className="animate-wing-flutter">
                {/* Left wings */}
                <path
                  d="M-2 -4 C-18 -32 -44 -26 -38 -4 C-34 8 -14 8 -2 2 Z"
                  fill="#b8a5e3"
                  opacity="0.92"
                />
                <path
                  d="M-2 2 C-16 6 -36 16 -24 30 C-15 40 -4 26 -2 10 Z"
                  fill="#e3b5c8"
                  opacity="0.9"
                />
                <circle cx="-22" cy="-10" r="4.5" fill="#f6efe6" opacity="0.65" />
                <circle cx="-17" cy="20" r="2.8" fill="#f6efe6" opacity="0.65" />
                {/* Right wings */}
                <path
                  d="M2 -4 C18 -32 44 -26 38 -4 C34 8 14 8 2 2 Z"
                  fill="#b8a5e3"
                  opacity="0.92"
                />
                <path
                  d="M2 2 C16 6 36 16 24 30 C15 40 4 26 2 10 Z"
                  fill="#e3b5c8"
                  opacity="0.9"
                />
                <circle cx="22" cy="-10" r="4.5" fill="#f6efe6" opacity="0.65" />
                <circle cx="17" cy="20" r="2.8" fill="#f6efe6" opacity="0.65" />
              </g>
              {/* Body & antennae */}
              <rect x="-2.2" y="-14" width="4.4" height="32" rx="2.2" fill="#f6efe6" />
              <path d="M-1 -14 Q-8 -27 -13 -24" fill="none" stroke="#d7dce8" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M1 -14 Q8 -27 13 -24" fill="none" stroke="#d7dce8" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="-13" cy="-24" r="1.8" fill="#e3b5c8" />
              <circle cx="13" cy="-24" r="1.8" fill="#e3b5c8" />
            </g>
          </g>
        </svg>
      );

    case 'luna-moth':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <g transform="translate(60, 56)">
            <g className="animate-wing-flutter">
              {/* Forewings */}
              <path
                d="M-2 -6 C-24 -26 -46 -18 -40 2 C-34 14 -14 12 -2 4 Z"
                fill="#c2dfc9"
                opacity="0.92"
              />
              <path
                d="M2 -6 C24 -26 46 -18 40 2 C34 14 14 12 2 4 Z"
                fill="#c2dfc9"
                opacity="0.92"
              />
              {/* Hindwings with Luna tails */}
              <path
                d="M-2 3 C-20 8 -34 16 -24 28 C-19 34 -22 44 -27 48 C-17 47 -12 36 -8 28 C-4 20 -2 12 -2 3 Z"
                fill="#a8d1b5"
                opacity="0.9"
              />
              <path
                d="M2 3 C20 8 34 16 24 28 C19 34 22 44 27 48 C17 47 12 36 8 28 C4 20 2 12 2 3 Z"
                fill="#a8d1b5"
                opacity="0.9"
              />
              {/* Wing crescent spots */}
              <circle cx="-22" cy="-5" r="4" fill="#f6efe6" stroke="#b8a5e3" strokeWidth="1.5" />
              <circle cx="22" cy="-5" r="4" fill="#f6efe6" stroke="#b8a5e3" strokeWidth="1.5" />
              <circle cx="-15" cy="18" r="2.8" fill="#f6efe6" stroke="#e3b5c8" strokeWidth="1.2" />
              <circle cx="15" cy="18" r="2.8" fill="#f6efe6" stroke="#e3b5c8" strokeWidth="1.2" />
            </g>
            {/* Fluffy cream moth body & feathered antennae */}
            <ellipse cx="0" cy="2" rx="4.5" ry="15" fill="#f6efe6" />
            <path d="M-2 -11 Q-9 -23 -15 -22" fill="none" stroke="#e3b5c8" strokeWidth="2" strokeLinecap="round" />
            <path d="M2 -11 Q9 -23 15 -22" fill="none" stroke="#e3b5c8" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'jewel-beetle':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Clover leaf under beetle */}
          <ellipse cx="60" cy="84" rx="34" ry="14" fill="#4f7c6b" opacity="0.5" />
          <g transform="translate(60, 62)">
            {/* Cute legs */}
            <path d="M-16 -10 L-27 -16 M-18 2 L-30 2 M-15 14 L-26 22" stroke="#d7dce8" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M16 -10 L27 -16 M18 2 L30 2 M15 14 L26 22" stroke="#d7dce8" strokeWidth="2.2" strokeLinecap="round" />
            {/* Head */}
            <ellipse cx="0" cy="-21" rx="10" ry="7" fill="#2c3363" stroke="#b8a5e3" strokeWidth="1.2" />
            <path d="M-4 -26 Q-9 -34 -14 -32" fill="none" stroke="#e3b5c8" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M4 -26 Q9 -34 14 -32" fill="none" stroke="#e3b5c8" strokeWidth="1.6" strokeLinecap="round" />
            {/* Iridescent rounded shell */}
            <ellipse cx="0" cy="4" rx="20" ry="23" fill="#3a4580" stroke="#b8a5e3" strokeWidth="1.5" />
            <path d="M0 -18 L0 27" stroke="#b8a5e3" strokeWidth="1.4" opacity="0.7" />
            {/* Shimmer highlights & starry dots */}
            <ellipse cx="-8" cy="-4" rx="4.5" ry="9" fill="#b8a5e3" opacity="0.45" transform="rotate(-14 -8 -4)" />
            <circle cx="9" cy="8" r="2.2" fill="#f3d8a3" opacity="0.88" />
            <circle cx="-9" cy="12" r="1.8" fill="#e3b5c8" opacity="0.88" />
            <circle cx="8" cy="-6" r="1.7" fill="#f6efe6" opacity="0.85" />
          </g>
        </svg>
      );

    case 'dragonfly':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <g transform="translate(60, 58) rotate(-18)">
            <g className="animate-wing-flutter">
              {/* Upper glass wings */}
              <ellipse cx="-24" cy="-8" rx="22" ry="6.5" fill="#d7dce8" opacity="0.65" stroke="#b8a5e3" strokeWidth="1" transform="rotate(14 -24 -8)" />
              <ellipse cx="24" cy="-8" rx="22" ry="6.5" fill="#d7dce8" opacity="0.65" stroke="#b8a5e3" strokeWidth="1" transform="rotate(-14 24 -8)" />
              {/* Lower glass wings */}
              <ellipse cx="-21" cy="5" rx="18" ry="5.5" fill="#e3b5c8" opacity="0.55" stroke="#e3b5c8" strokeWidth="1" transform="rotate(-12 -21 5)" />
              <ellipse cx="21" cy="5" rx="18" ry="5.5" fill="#e3b5c8" opacity="0.55" stroke="#e3b5c8" strokeWidth="1" transform="rotate(12 21 5)" />
            </g>
            {/* Slender shimmering body */}
            <rect x="-2" y="-14" width="4" height="48" rx="2" fill="#9bc9c7" />
            <circle cx="0" cy="-16" r="5" fill="#b8a5e3" />
            <circle cx="-2.4" cy="-17" r="1.8" fill="#f6efe6" />
            <circle cx="2.4" cy="-17" r="1.8" fill="#f6efe6" />
          </g>
        </svg>
      );

    case 'gecko':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          {/* Fern leaf backdrop */}
          <path d="M22 94 Q58 76 98 86" fill="none" stroke="#6c9d89" strokeWidth="4" strokeLinecap="round" />
          <g transform="translate(60, 62)">
            {/* Curled tail */}
            <path
              d="M-6 20 C-24 28 -36 16 -28 6 C-24 2 -18 5 -20 10"
              fill="none"
              stroke="#d9c6e8"
              strokeWidth="6.5"
              strokeLinecap="round"
            />
            {/* Tiny legs */}
            <path d="M-8 -4 L-20 -10 M9 -4 L21 -10 M-8 12 L-19 19 M9 12 L20 19" stroke="#d9c6e8" strokeWidth="4" strokeLinecap="round" />
            {/* Body */}
            <ellipse cx="0" cy="4" rx="10" ry="17" fill="#e8dcf2" />
            {/* Soft speckles */}
            <circle cx="-3" cy="-2" r="1.8" fill="#e3b5c8" />
            <circle cx="3" cy="5" r="2" fill="#b8a5e3" />
            <circle cx="-2" cy="11" r="1.6" fill="#e3b5c8" />
            {/* Sweet gecko head */}
            <ellipse cx="0" cy="-17" rx="11" ry="9.5" fill="#e8dcf2" />
            <circle cx="-5.5" cy="-19" r="3" fill="#231c35" />
            <circle cx="5.5" cy="-19" r="3" fill="#231c35" />
            <circle cx="-6.3" cy="-20" r="1" fill="#ffffff" />
            <circle cx="4.7" cy="-20" r="1" fill="#ffffff" />
            <path d="M-3 -13 Q0 -10.5 3 -13" fill="none" stroke="#6c5a82" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        </svg>
      );
  }
}

export function CrescentCatMoonScene() {
  return (
    <svg
      viewBox="0 0 380 280"
      className="w-full max-w-[360px] mx-auto overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="finalMoonHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f6efe6" stopOpacity="0.42" />
          <stop offset="60%" stopColor="#b8a5e3" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#080c1c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="finalMoonSurface" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff9ef" />
          <stop offset="100%" stopColor="#dfd3f2" />
        </linearGradient>
      </defs>

      {/* Halo & glowing crescent moon */}
      <circle cx="242" cy="96" r="88" fill="url(#finalMoonHalo)" />
      <path
        d="M256 42a48 48 0 1 0 38 75A39 39 0 0 1 256 42Z"
        fill="url(#finalMoonSurface)"
      />

      {/* Twinkling stars */}
      <path
        d="M84 56l1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8Z"
        fill="#f6efe6"
        className="animate-star-pulse"
      />
      <path
        d="M148 36l1.4 3.8 3.8 1.4-3.8 1.4-1.4 3.8-1.4-3.8-3.8-1.4 3.8-1.4Z"
        fill="#e3b5c8"
        className="animate-star-pulse"
      />
      <circle cx="318" cy="54" r="2" fill="#b8a5e3" />
      <circle cx="52" cy="112" r="1.8" fill="#e3b5c8" />

      {/* Floating butterflies */}
      <g transform="translate(116, 108)">
        <g className="animate-butterfly-drift">
          <g className="animate-wing-flutter">
            <path d="M0 0 C-9 -11 -19 -5 -13 4 C-17 10 -7 14 0 6 Z" fill="#e3b5c8" opacity="0.9" />
            <path d="M0 0 C9 -11 19 -5 13 4 C17 10 7 14 0 6 Z" fill="#b8a5e3" opacity="0.9" />
          </g>
          <rect x="-0.9" y="-4" width="1.8" height="11" rx="0.9" fill="#f6efe6" />
        </g>
      </g>

      <g transform="translate(294, 152) scale(0.82)">
        <g className="animate-butterfly-drift">
          <g className="animate-wing-flutter">
            <path d="M0 0 C-9 -11 -19 -5 -13 4 C-17 10 -7 14 0 6 Z" fill="#b8a5e3" opacity="0.88" />
            <path d="M0 0 C9 -11 19 -5 13 4 C17 10 7 14 0 6 Z" fill="#f6efe6" opacity="0.82" />
          </g>
          <rect x="-0.9" y="-4" width="1.8" height="11" rx="0.9" fill="#f6efe6" />
        </g>
      </g>

      {/* Soft midnight hill & tiny wildflowers */}
      <path
        d="M36 254 Q190 214 344 254 L344 266 L36 266 Z"
        fill="#131936"
        stroke="#b8a5e3"
        strokeOpacity="0.24"
        strokeWidth="1"
      />
      <circle cx="96" cy="242" r="3" fill="#e3b5c8" opacity="0.8" />
      <circle cx="112" cy="246" r="2.4" fill="#b8a5e3" opacity="0.8" />
      <circle cx="274" cy="244" r="2.8" fill="#f6efe6" opacity="0.75" />

      {/* Little cat sitting beneath the stars, gazing up at the moon */}
      <g transform="translate(178, 178)">
        <path
          d="M20 56 C42 54 48 36 38 26"
          fill="none"
          stroke="#252b54"
          strokeWidth="6.5"
          strokeLinecap="round"
          className="animate-tail-sway"
        />
        <ellipse cx="6" cy="40" rx="18" ry="22" fill="#1e2347" stroke="#b8a5e3" strokeWidth="1.2" />
        {/* Head tilted gently toward the moon */}
        <g transform="translate(8, 12) rotate(8)">
          <circle cx="0" cy="0" r="15" fill="#1e2347" stroke="#b8a5e3" strokeWidth="1.2" />
          <path d="M-12 -8 L-14 -24 L-2 -14 Z" fill="#1e2347" stroke="#b8a5e3" strokeWidth="1.2" />
          <path d="M12 -8 L14 -24 L2 -14 Z" fill="#1e2347" stroke="#b8a5e3" strokeWidth="1.2" />
          <path d="M-10 -10 L-11 -19 L-4 -14 Z" fill="#e3b5c8" opacity="0.45" />
          <path d="M10 -10 L11 -19 L4 -14 Z" fill="#e3b5c8" opacity="0.45" />
          {/* Rim highlight along face facing the moon */}
          <path d="M6 -12 A14 14 0 0 1 12 8" fill="none" stroke="#f6efe6" strokeWidth="1.3" opacity="0.65" />
        </g>
        {/* Collar charm */}
        <path d="M-5 24 Q6 29 17 24" fill="none" stroke="#e3b5c8" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="8" cy="29" r="2.5" fill="#f4d8a1" />
      </g>
    </svg>
  );
}
