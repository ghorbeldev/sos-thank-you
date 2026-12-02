import { useEffect, useId, useRef } from 'react';

function SchoolShape() {
  return (
    <>
      <ellipse cx="120" cy="158" rx="112" ry="12" fill="rgba(14,8,104,0.14)" />
      <rect x="30" y="58" width="180" height="100" rx="9" fill="#FFFFFF" stroke="#0E0868" strokeWidth="3" />
      <path d="M120 6 250 62H-10Z" fill="#0E0868" />
      <path d="M120 18 222 60H18Z" fill="#00AEEF" opacity="0.35" />
      <rect x="112" y="6" width="4" height="28" rx="2" fill="#0E0868" />
      <path d="M116 8h30l-8 9 8 9h-30Z" fill="#C82A45" />
      <circle cx="58" cy="86" r="12" fill="#DFF7FF" stroke="#00AEEF" strokeWidth="3" />
      <path d="M58 74v24M46 86h24" stroke="#0077CC" strokeWidth="2.5" />
      <rect x="88" y="74" width="28" height="24" rx="4" fill="#DFF7FF" stroke="#00AEEF" strokeWidth="2.5" />
      <rect x="124" y="74" width="28" height="24" rx="4" fill="#DFF7FF" stroke="#00AEEF" strokeWidth="2.5" />
      <rect x="160" y="74" width="28" height="24" rx="4" fill="#DFF7FF" stroke="#00AEEF" strokeWidth="2.5" />
      <rect x="88" y="112" width="24" height="20" rx="3" fill="#DFF7FF" stroke="#00AEEF" strokeWidth="2.5" />
      <rect x="152" y="112" width="24" height="20" rx="3" fill="#DFF7FF" stroke="#00AEEF" strokeWidth="2.5" />
      <path d="M116 158v-28a12 12 0 0 1 24 0v28Z" fill="#0077CC" />
      <rect x="14" y="156" width="212" height="8" rx="4" fill="#0E0868" opacity="0.18" />
    </>
  );
}

function ReceiptShape() {
  return (
    <>
      <rect x="0" y="0" width="66" height="88" rx="7" fill="#FFFFFF" stroke="rgba(14,8,104,0.16)" strokeWidth="1.5" />
      <rect x="9" y="11" width="34" height="4" rx="2" fill="#0E0868" opacity="0.28" />
      <rect x="9" y="21" width="48" height="3" rx="1.5" fill="#0E0868" opacity="0.14" />
      <rect x="9" y="29" width="38" height="3" rx="1.5" fill="#0E0868" opacity="0.14" />
      <rect x="7" y="42" width="52" height="20" rx="4" fill="#E6F8FE" />
      <text x="33" y="55" textAnchor="middle" fontFamily="Cairo, sans-serif" fontSize="7" fontWeight="800" fill="#0077CC">
        SOS
      </text>
      <rect x="9" y="70" width="24" height="3" rx="1.5" fill="#0E0868" opacity="0.14" />
      <path d="M49 71c3-4 9 0 0 6-9-6-3-10 0-6Z" fill="#C82A45" />
    </>
  );
}

function PencilShape() {
  return (
    <g transform="rotate(-28)">
      <rect x="0" y="0" width="76" height="19" rx="4" fill="#00AEEF" />
      <rect x="76" y="0" width="12" height="19" rx="2" fill="#0E0868" />
      <path d="M88 0 108 9.5 88 19Z" fill="#F5C2A0" />
      <path d="M103 6.5 108 9.5 103 12.5Z" fill="#232323" />
      <rect x="0" y="0" width="12" height="19" rx="4" fill="#C82A45" />
    </g>
  );
}

function BookShape() {
  return (
    <g>
      <path d="M0 22 40 8l4 34L4 56Z" fill="#FFFFFF" stroke="#0E0868" strokeWidth="2.5" />
      <path d="M80 22 40 8l4 34 40 14Z" fill="#E6F8FE" stroke="#0E0868" strokeWidth="2.5" />
      <path d="M40 8v34" stroke="#0E0868" strokeWidth="2.5" />
      <path d="M70 24l-20-7v6l20 7Z" fill="#00AEEF" opacity="0.55" />
    </g>
  );
}

function BusShape() {
  return (
    <g>
      <rect x="0" y="12" width="98" height="46" rx="9" fill="#00AEEF" />
      <path d="M8 12h82v11H8Z" fill="#0077CC" opacity="0.5" />
      <rect x="10" y="22" width="18" height="14" rx="3" fill="#F8FCFF" />
      <rect x="33" y="22" width="18" height="14" rx="3" fill="#F8FCFF" />
      <rect x="56" y="22" width="18" height="14" rx="3" fill="#F8FCFF" />
      <rect x="79" y="22" width="12" height="22" rx="3" fill="#0E0868" opacity="0.85" />
      <circle cx="24" cy="60" r="9" fill="#0E0868" />
      <circle cx="24" cy="60" r="3.5" fill="#FFFFFF" />
      <circle cx="76" cy="60" r="9" fill="#0E0868" />
      <circle cx="76" cy="60" r="3.5" fill="#FFFFFF" />
      <rect x="2" y="52" width="94" height="4" rx="2" fill="#0E0868" opacity="0.22" />
    </g>
  );
}

function TreeShape({ scale = 1 }) {
  return (
    <g transform={`scale(${scale})`}>
      <rect x="-3" y="8" width="6" height="40" rx="3" fill="#0E0868" opacity="0.32" />
      <circle cx="-13" cy="6" r="14" fill="#A6E6F6" />
      <circle cx="13" cy="6" r="14" fill="#A6E6F6" />
      <circle cx="0" cy="0" r="21" fill="#8FDDE8" />
      <circle cx="0" cy="-12" r="13" fill="#C7EDF9" />
    </g>
  );
}

function Birds() {
  return (
    <g
      fill="none"
      stroke="#0E0868"
      strokeWidth="3.5"
      strokeLinecap="round"
      opacity="0.22"
    >
      <path d="M0 0c7-7 13-7 20 0" />
      <path d="M34 12c6-6 11-6 17 0" />
      <path d="M14 26c5-5 9-5 14 0" />
    </g>
  );
}

function FieldRows({ d }) {
  return (
    <g fill="none" stroke="#0E0868" strokeWidth="2" opacity="0.09" strokeLinecap="round">
      {d.map((path) => (
        <path key={path} d={path} />
      ))}
    </g>
  );
}

function Clouds() {
  return (
    <g className="journey-clouds" fill="#FFFFFF" opacity="0.78">
      <rect x="150" y="86" width="92" height="22" rx="11" />
      <rect x="176" y="70" width="52" height="22" rx="11" />
      <rect x="610" y="60" width="76" height="18" rx="9" />
      <rect x="632" y="48" width="38" height="18" rx="9" />
    </g>
  );
}

function Road({ id, surface, center }) {
  return (
    <>
      <path d={surface} fill="none" stroke="rgba(14,8,104,0.1)" strokeWidth="118" strokeLinecap="round" />
      <path
        className="road-draw"
        d={surface}
        fill="none"
        stroke={`url(#${id}-road)`}
        strokeWidth="94"
        strokeLinecap="round"
        pathLength="1000"
      />
      <path
        className="road-center"
        d={center}
        fill="none"
        stroke="#8FE9FF"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="2 26"
        opacity="0.9"
      />
    </>
  );
}

export function JourneyLandscape({ label }) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const artRef = useRef(null);

  useEffect(() => {
    const node = artRef.current;
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let frame = 0;
    const moveTravelers = (progress) => {
      const paths = node.querySelectorAll('.road-draw');
      const travelers = node.querySelectorAll('.journey-traveler');
      const eased = Math.pow(progress, 1.5);
      paths.forEach((path, index) => {
        const traveler = travelers[index];
        if (!traveler) return;
        let length = 0;
        try {
          length = path.getTotalLength();
        } catch {
          return;
        }
        if (!length) return;
        const point = path.getPointAtLength(length * (0.02 + 0.94 * eased));
        traveler.setAttribute(
          'transform',
          `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)})`,
        );
      });
    };

    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const span = viewport + rect.height;
      const progress = Math.min(1, Math.max(0, (viewport - rect.top) / span));
      node.style.setProperty('--jp', (progress - 0.5).toFixed(4));
      moveTravelers(progress);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div className="journey-art" role="img" aria-label={label} ref={artRef}>
      <svg
        className="journey-art-svg journey-art-desktop"
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-d-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E7F8FF" />
            <stop offset="0.58" stopColor="#F6FCFF" />
            <stop offset="1" stopColor="#F8FAFC" />
          </linearGradient>
          <linearGradient id={`${uid}-d-hill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D8F4FC" />
            <stop offset="1" stopColor="#BEEBF8" />
          </linearGradient>
          <linearGradient id={`${uid}-d-ground`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#EFFBF5" />
            <stop offset="1" stopColor="#DDF6EE" />
          </linearGradient>
          <linearGradient id={`${uid}-d-road`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#141063" />
            <stop offset="1" stopColor="#0E0868" />
          </linearGradient>
          <radialGradient id={`${uid}-d-sun`}>
            <stop offset="0" stopColor="#E9FAFF" stopOpacity="0.95" />
            <stop offset="0.55" stopColor="#B9EFFF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#B9EFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1440" height="560" fill={`url(#${uid}-d-sky)`} />
        <g className="journey-parallax" style={{ '--depth': 16 }}>
          <circle cx="890" cy="86" r="170" className="journey-sun" fill={`url(#${uid}-d-sun)`} />
          <circle cx="890" cy="86" r="54" fill="#F4FDFF" stroke="#BEEBF8" strokeWidth="2" />
        </g>
        <g className="journey-parallax" style={{ '--depth': 40 }}>
          <g className="journey-drift-x">
            <Clouds />
          </g>
        </g>
        <g transform="translate(584 126)">
          <g className="journey-parallax" style={{ '--depth': 52 }}>
            <Birds />
          </g>
        </g>

        <g className="journey-parallax" style={{ '--depth': -24 }}>
          <path d="M0 340C150 286 330 300 520 342s330 44 470 2 300-70 450-38v214H0Z" fill="#E4F7FE" />
        </g>
        <path d="M0 388C180 316 338 330 520 378s330 54 474 4 288-92 446-52v230H0Z" fill={`url(#${uid}-d-hill)`} />
        <path d="M0 452c190-46 340-24 508 16s334 46 496-2 294-64 436-28v122H0Z" fill={`url(#${uid}-d-ground)`} />

        <FieldRows
          d={[
            'M846 472c120-16 240-12 360 8',
            'M868 496c110-12 220-8 330 10',
            'M176 494c80-12 160-10 240 2',
          ]}
        />
        <g transform="translate(252 452)">
          <g className="journey-parallax" style={{ '--depth': -10 }}>
            <TreeShape scale={1.1} />
          </g>
        </g>
        <g transform="translate(1226 438)">
          <g className="journey-parallax" style={{ '--depth': -10 }}>
            <TreeShape scale={1.35} />
          </g>
        </g>
        <g transform="translate(806 484)">
          <g className="journey-parallax" style={{ '--depth': -8 }}>
            <TreeShape scale={0.85} />
          </g>
        </g>

        <Road
          id={`${uid}-d`}
          surface="M110 528C300 500 300 420 470 418s220 52 350 20 180-108 300-120"
          center="M118 520C298 494 312 428 470 426s216 50 344 18 178-104 292-116"
        />

        <g className="journey-traveler" transform="translate(124 520)">
          <circle className="journey-traveler-halo" r="13" />
          <circle className="journey-traveler-dot" r="5" />
        </g>

        <g transform="translate(1010 160)">
          <g className="journey-school">
            <SchoolShape />
          </g>
        </g>

        <g transform="translate(430 372)">
          <g className="journey-landmark" style={{ '--i': 0 }}>
            <PencilShape />
          </g>
        </g>
        <g transform="translate(690 386)">
          <g className="journey-landmark" style={{ '--i': 1 }}>
            <BookShape />
          </g>
        </g>
        <g transform="translate(885 302)">
          <g className="journey-landmark" style={{ '--i': 2 }}>
            <BusShape />
          </g>
        </g>

        <g transform="translate(76 424) rotate(-8)">
          <g className="journey-receipt">
            <ReceiptShape />
          </g>
        </g>

        <g fill="#0E0868" opacity="0.18">
          <circle cx="234" cy="484" r="6" />
          <circle cx="268" cy="496" r="4" />
          <circle cx="980" cy="470" r="5" />
          <circle cx="1012" cy="486" r="3.5" />
          <circle cx="1310" cy="500" r="6" />
        </g>
        <g fill="#00AEEF" opacity="0.55">
          <circle cx="620" cy="500" r="4" />
          <circle cx="648" cy="508" r="2.5" />
          <circle cx="1218" cy="486" r="3.5" />
        </g>
      </svg>

      <svg
        className="journey-art-svg journey-art-mobile"
        viewBox="0 0 760 520"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-m-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E7F8FF" />
            <stop offset="0.58" stopColor="#F6FCFF" />
            <stop offset="1" stopColor="#F8FAFC" />
          </linearGradient>
          <linearGradient id={`${uid}-m-hill`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D8F4FC" />
            <stop offset="1" stopColor="#BEEBF8" />
          </linearGradient>
          <linearGradient id={`${uid}-m-ground`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#EFFBF5" />
            <stop offset="1" stopColor="#DDF6EE" />
          </linearGradient>
          <linearGradient id={`${uid}-m-road`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#141063" />
            <stop offset="1" stopColor="#0E0868" />
          </linearGradient>
          <radialGradient id={`${uid}-m-sun`}>
            <stop offset="0" stopColor="#E9FAFF" stopOpacity="0.95" />
            <stop offset="0.55" stopColor="#B9EFFF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#B9EFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="760" height="520" fill={`url(#${uid}-m-sky)`} />
        <g className="journey-parallax" style={{ '--depth': 14 }}>
          <circle cx="340" cy="120" r="118" className="journey-sun" fill={`url(#${uid}-m-sun)`} />
          <circle cx="340" cy="120" r="38" fill="#F4FDFF" stroke="#BEEBF8" strokeWidth="2" />
        </g>
        <g className="journey-parallax" style={{ '--depth': 34 }}>
          <g className="journey-drift-x">
            <g className="journey-clouds" fill="#FFFFFF" opacity="0.8">
              <rect x="82" y="76" width="72" height="18" rx="9" />
              <rect x="100" y="63" width="38" height="18" rx="9" />
              <rect x="388" y="48" width="58" height="15" rx="7.5" />
            </g>
          </g>
        </g>
        <g transform="translate(128 74)">
          <g className="journey-parallax" style={{ '--depth': 46 }}>
            <Birds />
          </g>
        </g>

        <g className="journey-parallax" style={{ '--depth': -20 }}>
          <path d="M0 318c96-44 204-44 312-12s156 30 234 0 136-38 214-14v228H0Z" fill="#E4F7FE" />
        </g>
        <path d="M0 356c104-56 194-58 286-30s158 42 236 4 152-66 238-36v226H0Z" fill={`url(#${uid}-m-hill)`} />
        <path d="M0 430c108-34 190-16 286 14s176 34 250-4 142-44 224-18v98H0Z" fill={`url(#${uid}-m-ground)`} />

        <FieldRows d={['M392 452c70-10 150-8 220 4', 'M150 470c56-8 112-6 168 4']} />
        <g transform="translate(148 434) scale(0.9)">
          <g className="journey-parallax" style={{ '--depth': -8 }}>
            <TreeShape scale={1} />
          </g>
        </g>
        <g transform="translate(646 402) scale(0.95)">
          <g className="journey-parallax" style={{ '--depth': -8 }}>
            <TreeShape scale={1} />
          </g>
        </g>

        <Road
          id={`${uid}-m`}
          surface="M96 512c136-4 188-74 268-96s122-74 182-112 60-92 64-128"
          center="M104 504c132-8 184-78 262-98s120-76 178-112 60-88 66-120"
        />

        <g className="journey-traveler" transform="translate(106 504)">
          <circle className="journey-traveler-halo" r="11" />
          <circle className="journey-traveler-dot" r="4.5" />
        </g>

        <g transform="translate(498 46) scale(0.8)">
          <g className="journey-school">
            <SchoolShape />
          </g>
        </g>

        <g transform="translate(228 402) scale(0.78)">
          <g className="journey-landmark" style={{ '--i': 0 }}>
            <PencilShape />
          </g>
        </g>
        <g transform="translate(356 338) scale(0.8)">
          <g className="journey-landmark" style={{ '--i': 1 }}>
            <BookShape />
          </g>
        </g>
        <g transform="translate(488 264) scale(0.7)">
          <g className="journey-landmark" style={{ '--i': 2 }}>
            <BusShape />
          </g>
        </g>

        <g transform="translate(54 420) scale(0.92) rotate(-8)">
          <g className="journey-receipt">
            <ReceiptShape />
          </g>
        </g>

        <g fill="#0E0868" opacity="0.18">
          <circle cx="170" cy="472" r="5" />
          <circle cx="198" cy="484" r="3.5" />
          <circle cx="664" cy="454" r="4.5" />
        </g>
        <g fill="#00AEEF" opacity="0.55">
          <circle cx="320" cy="492" r="3.5" />
          <circle cx="348" cy="500" r="2.5" />
        </g>
      </svg>
    </div>
  );
}
