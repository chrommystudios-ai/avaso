const iconProps = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '1.75',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
}

export function LeafIcon({ className = '', filled = false }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps} fill={filled ? 'currentColor' : 'none'}>
      <path d="M19 5C12 5 6.5 9.2 6.5 16c0 1 .2 2 .5 2.8C13.5 18.8 19 13.4 19 5Z" />
      <path d="M5 19c2.8-2.8 6.4-5.4 10.5-7.5" stroke={filled ? '#FDF7EC' : 'currentColor'} />
    </svg>
  )
}

export function DualLeafIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M12 20V11" />
      <path d="M12 13C7.5 13 4.5 9.8 4.5 5.5 9 5.5 12 8.5 12 13Z" />
      <path d="M12 15c4.5 0 7.5-3.2 7.5-7.5-4.5 0-7.5 3-7.5 7.5Z" />
    </svg>
  )
}

export function PhoneIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9Z" />
    </svg>
  )
}

export function MailIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  )
}

export function SearchIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  )
}

export function UserIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  )
}

export function CartIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="18" cy="20" r="1.4" />
      <path d="M2.5 4h2.8l2.2 10.6a1.5 1.5 0 0 0 1.5 1.2h8.8a1.5 1.5 0 0 0 1.5-1.1L21 7.5H6.2" />
    </svg>
  )
}

export function ChevronDownIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function ChevronLeftIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}

export function ChevronRightIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

export function ArrowRightIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function PlayCircleIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <polygon points="10,8.5 16,12 10,15.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function HeartIcon({ className = '', filled = false }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      {...iconProps}
      fill={filled ? 'currentColor' : 'none'}
    >
      <path d="M12 20.4s-7.5-4.7-9.2-9.2C1.6 8 3.6 4.8 7 4.8c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.4 0 5.4 3.2 4.2 6.4-1.7 4.5-9.2 9.2-9.2 9.2Z" />
    </svg>
  )
}

export function FlaskIcon({ className = '', withLeaf = false }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M9 3h6" />
      <path d="M10 3v5.2L4.8 17.6A2 2 0 0 0 6.5 20.5h11a2 2 0 0 0 1.7-2.9L14 8.2V3" />
      {withLeaf ? (
        <path d="M15.2 12.2c-2.6 0-4.6 1.7-4.6 4.2 2.6 0 4.6-1.7 4.6-4.2Z" />
      ) : (
        <path d="M7.2 14.5h9.6" />
      )}
    </svg>
  )
}

export function ShieldCheckIcon({ className = '', plus = false }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M12 3 4.5 6.2v5.6c0 4.6 3.2 8.4 7.5 9.7 4.3-1.3 7.5-5.1 7.5-9.7V6.2L12 3Z" />
      {plus ? (
        <>
          <path d="M12 8.5v5" />
          <path d="M9.5 11h5" />
        </>
      ) : (
        <path d="m8.8 12.2 2.2 2.2 4.4-4.6" />
      )}
    </svg>
  )
}

export function AwardIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <circle cx="12" cy="9.5" r="5.5" />
      <path d="m12 6.8.8 1.6 1.8.2-1.3 1.3.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.3 1.8-.2.8-1.6Z" />
      <path d="M8.8 14.2 7.5 21l4.5-2.2L16.5 21l-1.3-6.8" />
    </svg>
  )
}

export function SealCheckIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M12 2.8 14.4 4l2.7-.2 1.2 2.4 2.4 1.2-.2 2.7L21.7 12l-1.2 2.4.2 2.7-2.4 1.2-1.2 2.4-2.7-.2L12 21.7l-2.4-1.2-2.7.2-1.2-2.4-2.4-1.2.2-2.7L2.3 12l1.2-2.4-.2-2.7 2.4-1.2L6.9 3.8l2.7.2L12 2.8Z" />
      <path d="m9 12.2 2 2 4.2-4.2" />
    </svg>
  )
}

export function GlobeIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <circle cx="12" cy="12" r="8.5" />
      <ellipse cx="12" cy="12" rx="4" ry="8.5" />
      <path d="M4 9.5h16" />
      <path d="M4 14.5h16" />
    </svg>
  )
}

export function HeartPulseIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M12 20s-7-4.5-8.7-8.7C2.1 8.3 4 5.2 7.2 5.2c1.9 0 3.5 1 4.8 2.5 1.3-1.5 2.9-2.5 4.8-2.5 3.2 0 5.1 3.1 3.9 6.1C19 15.5 12 20 12 20Z" />
      <path d="M6.5 12h2.4l1.5-2.6 2.5 5 1.5-2.4h3" />
    </svg>
  )
}

export function BulbIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M9 17.5h6" />
      <path d="M10 20.5h4" />
      <path d="M8.5 14.5c-.9-1-1.5-2.3-1.5-3.8a5 5 0 1 1 10 0c0 1.5-.6 2.8-1.5 3.8-.5.5-.8 1.2-.9 2h-5.2c-.1-.8-.4-1.5-.9-2Z" />
      <path d="M12 2.5v1.5" />
      <path d="M4.2 10.5H2.8" />
      <path d="M21.2 10.5h-1.4" />
      <path d="m6.2 4.8 1 1" />
      <path d="m17.8 4.8-1 1" />
    </svg>
  )
}

export function UsersIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <circle cx="12" cy="8.5" r="3" />
      <path d="M6.8 19a5.2 5.2 0 0 1 10.4 0" />
      <circle cx="5.8" cy="10.2" r="2.2" />
      <path d="M2.5 18.5a4 4 0 0 1 4.2-3.5" />
      <circle cx="18.2" cy="10.2" r="2.2" />
      <path d="M21.5 18.5a4 4 0 0 0-4.2-3.5" />
    </svg>
  )
}

export function HandshakeIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="m3.5 11.5 4-4 3.2 1.6 3.5-2.4 6.3 4.8-2.8 3.2" />
      <path d="m3.5 11.5 4.2 4.5 2.3-1.4 3.2 3.1a1.5 1.5 0 0 0 2.1 0l4.2-4.2" />
      <path d="m11.5 16 1.8 1.7" />
      <path d="m13.8 14 1.8 1.7" />
    </svg>
  )
}

export function EcoCycleIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M7 5.5A8 8 0 0 1 19.5 10" />
      <path d="m17 10 2.5.4.8-2.4" />
      <path d="M17 18.5A8 8 0 0 1 4.5 14" />
      <path d="M7 14l-2.5-.4-.8 2.4" />
      <path d="M14.5 9.5c-3 0-5 2-5 5 3 0 5-2 5-5Z" />
    </svg>
  )
}

export function CapsuleIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <rect x="4" y="8.5" width="16" height="7" rx="3.5" transform="rotate(-35 12 12)" />
      <path d="m9.6 9.6 4.8 4.8" />
    </svg>
  )
}

export function MortarIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M4.5 12h15a7.5 7.5 0 0 1-15 0Z" />
      <path d="M8.5 19.5h7" />
      <path d="m14.5 12 3.5-6" />
    </svg>
  )
}

export function DropletIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M12 3.5S6.5 10 6.5 14.2a5.5 5.5 0 0 0 11 0C17.5 10 12 3.5 12 3.5Z" />
    </svg>
  )
}

export function ProductsPackIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <rect x="3.5" y="10.5" width="8.5" height="9.5" rx="1.5" />
      <path d="M5.5 10.5V8.5h4.5v2" />
      <rect x="13.5" y="5" width="7" height="15" rx="1.5" />
      <path d="M15 5V3.5h4V5" />
      <path d="M7.7 13.8c-1.3 0-2.2.9-2.2 2.2 1.3 0 2.2-.9 2.2-2.2Z" />
    </svg>
  )
}

export function HeadsetIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="3" y="13" width="3.5" height="5.5" rx="1.5" />
      <rect x="17.5" y="13" width="3.5" height="5.5" rx="1.5" />
      <path d="M19 18.5a3 3 0 0 1-3 2.5h-3" />
    </svg>
  )
}

export function SocialIcon({ name, className = '' }) {
  if (name === 'Instagram') {
    return (
      <svg viewBox="0 0 24 24" className={className} {...iconProps}>
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="16.8" cy="7.2" r=".8" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (name === 'YouTube') {
    return (
      <svg viewBox="0 0 24 24" className={className} {...iconProps}>
        <rect x="3" y="6" width="18" height="12" rx="3.5" />
        <polygon points="10.2,9.5 15.4,12 10.2,14.5" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (name === 'Facebook') {
    return (
      <svg viewBox="0 0 24 24" className={className} {...iconProps}>
        <path d="M14.5 4.5H17V2h-2.8a4.2 4.2 0 0 0-4.2 4.2V9H7.5v3H10v8h3.2v-8h3l.6-3h-3.6V6.5c0-1 .5-2 1.3-2Z" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className={className} {...iconProps}>
      <path d="M12 3.5a8.4 8.4 0 0 0-7.3 12.6L3.5 20.5l4.6-1.2A8.5 8.5 0 1 0 12 3.5Z" />
      <path d="M9.5 8.8c.2-.4.5-.4.8-.4h.6c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.1.3 0 .5a6.6 6.6 0 0 0 2.4 2.4c.2.1.4.1.5 0l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.6c0 .3 0 .6-.4.8-.5.3-1.6.6-3-.1a10.4 10.4 0 0 1-4.8-4.8c-.7-1.4-.4-2.5-.1-3Z" />
    </svg>
  )
}

export function WellnessSwoosh() {
  return (
    <svg
      className="wellness-swoosh"
      viewBox="0 0 260 18"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M4,14 C82,3 172,2 256,9 C170,7 82,10 4,16 Z" fill="currentColor" />
    </svg>
  )
}

export function HeroWave() {
  return (
    <svg
      className="wave-svg hero-wave"
      viewBox="0 0 1440 104"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,26 C185,4 380,14 610,50 L0,68 Z"
        fill="#B3C46C"
      />
      <path
        d="M0,36 C195,12 395,28 615,54 C855,80 1130,42 1440,12 L1440,104 L0,104 Z"
        fill="#1F3D08"
      />
      <path
        d="M0,78 C340,102 680,102 1030,78 C1240,64 1360,68 1440,78 L1440,104 L0,104 Z"
        fill="#FDF7EC"
      />
    </svg>
  )
}

export function BandTopWave() {
  return (
    <svg
      className="wave-svg band-wave-top"
      viewBox="0 0 1440 60"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,44 C260,4 540,4 820,30 C1080,54 1280,44 1440,14 L1440,60 L0,60 Z"
        fill="#1F3D08"
      />
    </svg>
  )
}

export function BandBottomWave() {
  return (
    <svg
      className="wave-svg band-wave-bottom"
      viewBox="0 0 1440 52"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,12 C320,46 660,46 980,22 C1200,6 1340,14 1440,32 L1440,52 L0,52 Z"
        fill="#FDF7EC"
      />
    </svg>
  )
}

export function FooterGoldWave() {
  return (
    <svg
      className="wave-svg footer-wave"
      viewBox="0 0 1440 76"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,38 C280,6 540,56 840,32 C1100,12 1290,4 1440,26 L1440,76 L0,76 Z"
        fill="#FAD367"
      />
      <path
        d="M0,50 C280,18 540,68 840,44 C1100,24 1290,16 1440,38 L1440,76 L0,76 Z"
        fill="#1F3D08"
      />
    </svg>
  )
}

export function CardSwoosh() {
  return (
    <svg
      className="card-swoosh"
      viewBox="0 0 260 28"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0,0 C45,18 125,25 260,28 L0,28 Z" fill="#639625" />
    </svg>
  )
}

export function CornerLeafCluster({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 80 56" aria-hidden="true">
      <path
        d="M14 52C12 36 22 22 39 14c-1 18-9 30-25 38Z"
        fill="#5E9421"
        opacity=".85"
      />
      <path
        d="M14 52C21 39 29 29 38 16"
        stroke="#A4D15B"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M16 53c11-11 26-14 42-8-12 10-26 13-42 8Z"
        fill="#7BB135"
        opacity=".9"
      />
      <path
        d="M2 52C0 38 4 27 12 18c5 12 4 24-10 34Z"
        fill="#447315"
        opacity=".78"
      />
    </svg>
  )
}

export function WhyConnectors() {
  return (
    <svg
      className="why-connectors"
      viewBox="0 0 1200 500"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Left 4 connectors from pills (362, 338, 338, 362) to circle R=196 centered at (601, 250) */}
      <path d="M362,106 C418,106 430,114 453,124" />
      <circle cx="362" cy="106" r="4" />
      <circle cx="453" cy="124" r="4" />

      <path d="M338,202 C376,202 388,204 409,209" />
      <circle cx="338" cy="202" r="4" />
      <circle cx="409" cy="209" r="4" />

      <path d="M338,298 C376,298 388,296 409,291" />
      <circle cx="338" cy="298" r="4" />
      <circle cx="409" cy="291" r="4" />

      <path d="M362,394 C418,394 430,386 453,376" />
      <circle cx="362" cy="394" r="4" />
      <circle cx="453" cy="376" r="4" />

      {/* Right 5 connectors from pills (838, 838, 862, 838, 838) to circle R=196 centered at (601, 250) */}
      <path d="M838,61 C782,61 762,80 737,109" />
      <circle cx="838" cy="61" r="4" />
      <circle cx="737" cy="109" r="4" />

      <path d="M838,157 C806,157 794,164 780,175" />
      <circle cx="838" cy="157" r="4" />
      <circle cx="780" cy="175" r="4" />

      <path d="M862,253 C828,253 812,251 796,251" />
      <circle cx="862" cy="253" r="4" />
      <circle cx="796" cy="251" r="4" />

      <path d="M838,346 C806,346 794,338 780,326" />
      <circle cx="838" cy="346" r="4" />
      <circle cx="780" cy="326" r="4" />

      <path d="M838,439 C782,439 762,418 737,391" />
      <circle cx="838" cy="439" r="4" />
      <circle cx="737" cy="391" r="4" />
    </svg>
  )
}
