export default function ThemeIllustration({ type }) {
  switch (type) {
    case "love-hope":
      return (
        <svg viewBox="0 0 180 120" className="verse-svg">
          <defs>
            <linearGradient id="skyLove" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE4E6" />
              <stop offset="100%" stopColor="#FEF08A" />
            </linearGradient>
          </defs>
          <rect width="180" height="120" rx="18" fill="url(#skyLove)" />
          <path d="M25 95 A65 65 0 0 1 155 95" fill="none" stroke="#2B8CEE" strokeWidth="7" strokeLinecap="round" />
          <path d="M37 95 A53 53 0 0 1 143 95" fill="none" stroke="#FFD13B" strokeWidth="7" strokeLinecap="round" />
          <path d="M90 88 C52 62, 48 32, 70 32 C81 32, 90 43, 90 43 C90 43, 99 32, 110 32 C132 32, 128 62, 90 88 Z" fill="#FF6B6B" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="34" cy="26" r="6" fill="#FFD13B" />
          <circle cx="146" cy="28" r="5" fill="#2B8CEE" />
        </svg>
      );
    case "strength-courage":
      return (
        <svg viewBox="0 0 180 120" className="verse-svg">
          <defs>
            <linearGradient id="skyCourage" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#EFF6FF" />
            </linearGradient>
          </defs>
          <rect width="180" height="120" rx="18" fill="url(#skyCourage)" />
          <polygon points="20,105 65,45 110,105" fill="#2B8CEE" />
          <polygon points="75,105 120,38 165,105" fill="#1D4ED8" />
          <polygon points="120,38 107,58 120,53 133,58" fill="#FFFFFF" />
          <polygon points="90,14 98,32 118,34 103,47 108,66 90,56 72,66 77,47 62,34 82,32" fill="#FFD13B" stroke="#FF6B6B" strokeWidth="2.5" />
        </svg>
      );
    case "armour-protection":
      return (
        <svg viewBox="0 0 180 120" className="verse-svg">
          <rect width="180" height="120" rx="18" fill="#E0E7FF" />
          <circle cx="90" cy="60" r="46" fill="#FFFFFF" opacity="0.7" />
          <path d="M90 16 L130 30 V62 C130 85 90 104 90 104 C90 104 50 85 50 62 V30 Z" fill="#2B8CEE" stroke="#FFD13B" strokeWidth="5" />
          <path d="M90 34 V84 M68 56 H112" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
          <circle cx="34" cy="30" r="5" fill="#FF6B6B" />
          <circle cx="148" cy="86" r="6" fill="#FFD13B" />
        </svg>
      );
    case "bible-word":
      return (
        <svg viewBox="0 0 180 120" className="verse-svg">
          <rect width="180" height="120" rx="18" fill="#FEF3C7" />
          <circle cx="90" cy="32" r="22" fill="#FFD13B" />
          <path d="M36 38 Q63 30 90 40 Q117 30 144 38 V94 Q117 86 90 96 Q63 86 36 94 Z" fill="#FFFFFF" stroke="#2B8CEE" strokeWidth="4" />
          <line x1="90" y1="40" x2="90" y2="96" stroke="#2B8CEE" strokeWidth="3" />
          <line x1="48" y1="56" x2="78" y2="56" stroke="#FF6B6B" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="48" y1="70" x2="78" y2="70" stroke="#2B8CEE" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="102" y1="56" x2="132" y2="56" stroke="#FF6B6B" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="102" y1="70" x2="132" y2="70" stroke="#2B8CEE" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case "peace-rest":
      return (
        <svg viewBox="0 0 180 120" className="verse-svg">
          <rect width="180" height="120" rx="18" fill="#DCFCE7" />
          <circle cx="90" cy="54" r="28" fill="#FFD13B" />
          <path d="M25 84 Q58 70 90 84 T155 84" fill="none" stroke="#2B8CEE" strokeWidth="6" strokeLinecap="round" />
          <path d="M35 98 Q65 86 95 98 T150 98" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
          <path d="M68 42 Q78 32 90 42 Q102 32 112 42" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case "guidance-trust":
      return (
        <svg viewBox="0 0 180 120" className="verse-svg">
          <rect width="180" height="120" rx="18" fill="#E0F2FE" />
          <circle cx="90" cy="60" r="40" fill="#FFFFFF" stroke="#2B8CEE" strokeWidth="5" />
          <polygon points="90,26 102,60 90,94 78,60" fill="#FF6B6B" />
          <polygon points="56,60 90,48 124,60 90,72" fill="#2B8CEE" opacity="0.7" />
          <circle cx="90" cy="60" r="7" fill="#FFD13B" />
        </svg>
      );
    case "light-chosen":
      return (
        <svg viewBox="0 0 180 120" className="verse-svg">
          <rect width="180" height="120" rx="18" fill="#FEF9C3" />
          <circle cx="90" cy="60" r="24" fill="#FFD13B" stroke="#FF6B6B" strokeWidth="4" />
          <g stroke="#2B8CEE" strokeWidth="5" strokeLinecap="round">
            <line x1="90" y1="14" x2="90" y2="27" />
            <line x1="90" y1="93" x2="90" y2="106" />
            <line x1="44" y1="60" x2="57" y2="60" />
            <line x1="123" y1="60" x2="136" y2="60" />
            <line x1="58" y1="28" x2="67" y2="37" />
            <line x1="113" y1="83" x2="122" y2="92" />
            <line x1="122" y1="28" x2="113" y2="37" />
            <line x1="67" y1="83" x2="58" y2="92" />
          </g>
        </svg>
      );
    case "family-humility":
      return (
        <svg viewBox="0 0 180 120" className="verse-svg">
          <rect width="180" height="120" rx="18" fill="#FCE7F3" />
          <circle cx="62" cy="42" r="14" fill="#2B8CEE" />
          <path d="M38 95 C38 66, 86 66, 86 95" fill="#2B8CEE" />
          <circle cx="118" cy="42" r="14" fill="#FF6B6B" />
          <path d="M94 95 C94 66, 142 66, 142 95" fill="#FF6B6B" />
          <circle cx="90" cy="62" r="11" fill="#FFD13B" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M74 98 C74 78, 106 78, 106 98" fill="#FFD13B" />
        </svg>
      );
    case "new-creation":
      return (
        <svg viewBox="0 0 180 120" className="verse-svg">
          <rect width="180" height="120" rx="18" fill="#EDE9FE" />
          <ellipse cx="68" cy="58" rx="24" ry="30" fill="#FFD13B" stroke="#2B8CEE" strokeWidth="3.5" />
          <ellipse cx="112" cy="58" rx="24" ry="30" fill="#FF6B6B" stroke="#2B8CEE" strokeWidth="3.5" />
          <circle cx="64" cy="52" r="7" fill="#FFFFFF" />
          <circle cx="116" cy="52" r="7" fill="#FFFFFF" />
          <line x1="90" y1="30" x2="90" y2="92" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case "prayer-thanks":
      return (
        <svg viewBox="0 0 180 120" className="verse-svg">
          <rect width="180" height="120" rx="18" fill="#FFEDD5" />
          <path d="M90 30 L68 92 H87 V30 Z" fill="#FFD13B" stroke="#2B8CEE" strokeWidth="3" />
          <path d="M90 30 L112 92 H93 V30 Z" fill="#FFD13B" stroke="#2B8CEE" strokeWidth="3" />
          <circle cx="90" cy="18" r="6" fill="#FF6B6B" />
          <circle cx="52" cy="36" r="5" fill="#2B8CEE" />
          <circle cx="128" cy="36" r="5" fill="#2B8CEE" />
        </svg>
      );
    case "kingdom-provision":
      return (
        <svg viewBox="0 0 180 120" className="verse-svg">
          <rect width="180" height="120" rx="18" fill="#DBEAFE" />
          <polygon points="42,84 52,38 74,60 90,28 106,60 128,38 138,84" fill="#FFD13B" stroke="#2B8CEE" strokeWidth="4" />
          <rect x="42" y="84" width="96" height="12" rx="6" fill="#FF6B6B" />
          <circle cx="90" cy="22" r="5" fill="#FF6B6B" />
          <circle cx="52" cy="32" r="4" fill="#2B8CEE" />
          <circle cx="128" cy="32" r="4" fill="#2B8CEE" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 120" className="verse-svg">
          <rect width="180" height="120" rx="18" fill="#CCFBF1" />
          <circle cx="90" cy="60" r="32" fill="#2B8CEE" stroke="#FFD13B" strokeWidth="4" />
          <path d="M74 60 L85 71 L108 48" fill="none" stroke="#FFD13B" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
  }
}
