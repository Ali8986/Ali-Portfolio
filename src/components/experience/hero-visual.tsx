export function HeroVisual() {
  return (
    <div className="hero-visual-fallback" aria-hidden="true">
      <div className="hero-visual__halo" />
      <svg
        className="hero-visual__drawing"
        fill="none"
        viewBox="0 0 640 640"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="320"
          cy="320"
          r="246"
          stroke="currentColor"
          strokeOpacity=".13"
        />
        <circle
          cx="320"
          cy="320"
          r="184"
          stroke="currentColor"
          strokeDasharray="1 9"
          strokeOpacity=".25"
        />
        <circle
          cx="320"
          cy="320"
          r="126"
          stroke="currentColor"
          strokeOpacity=".2"
        />
        <path
          d="M75 320h490M320 75v490M146.5 146.5l347 347m0-347-347 347"
          stroke="currentColor"
          strokeOpacity=".09"
        />
        <path
          d="M180 394c29-85 91-143 167-143 58 0 102 37 112 90 12 63-31 117-88 117-40 0-68-28-68-65 0-37 28-65 65-65"
          stroke="var(--color-lime)"
          strokeLinecap="round"
          strokeWidth="1.5"
        />
        <circle cx="417" cy="251" r="4" fill="var(--color-lime)" />
        <circle
          cx="368"
          cy="393"
          r="120"
          fill="url(#orb-glow)"
          fillOpacity=".42"
        />
        <defs>
          <radialGradient
            cx="0"
            cy="0"
            gradientTransform="translate(368 393) rotate(90) scale(120)"
            gradientUnits="userSpaceOnUse"
            id="orb-glow"
            r="1"
          >
            <stop stopColor="#C4FF3B" stopOpacity=".19" />
            <stop offset="1" stopColor="#C4FF3B" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      <div className="hero-visual__caption">
        <span>AO / 01</span>
        <span>Form follows feeling</span>
      </div>
    </div>
  );
}
