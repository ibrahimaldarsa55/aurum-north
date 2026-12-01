import type { ProjectVariant } from "@/lib/content";

/**
 * Hand-built, code-only illustrations of each concept website.
 * No stock photography is used, so there are no licensing concerns,
 * and the mockups stay crisp at any size.
 */
export function ProjectMockup({ variant, className = "" }: { variant: ProjectVariant; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-ink-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] ${className}`}
      aria-hidden
    >
      <BrowserBar />
      <div className="aspect-[16/10] w-full [container-type:inline-size]">
        {variant === "automotive" && <Automotive />}
        {variant === "luxury" && <Luxury />}
        {variant === "corporate" && <Corporate />}
        {variant === "horology" && <Horology />}
      </div>
    </div>
  );
}

function BrowserBar() {
  return (
    <div className="flex items-center gap-1.5 border-b border-white/5 bg-[#151515] px-3 py-2">
      <span className="size-2 rounded-full bg-white/15" />
      <span className="size-2 rounded-full bg-white/15" />
      <span className="size-2 rounded-full bg-white/15" />
      <span className="ml-3 h-3 w-1/3 rounded-full bg-white/5" />
    </div>
  );
}

/* --- Automotive detailing ------------------------------------------ */
function Automotive() {
  return (
    <div className="relative flex h-full flex-col bg-[#0E0F11] text-white">
      <div className="flex items-center justify-between px-[5%] py-[3%]">
        <span className="text-[clamp(6px,2.4cqw,22px)] font-bold tracking-[0.3em] whitespace-nowrap">NOCTURNE</span>
        <div className="flex gap-[6%]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-[3px] w-6 rounded bg-white/25" />
          ))}
        </div>
        <span className="rounded-full bg-[#C6A15B] px-2 py-0.5 text-[clamp(5px,1.8cqw,18px)] font-bold text-black">
          BOOK
        </span>
      </div>
      <div className="relative flex flex-1 items-center px-[5%]">
        <div className="relative z-10 w-1/2">
          <span className="mb-2 block h-[3px] w-8 bg-[#C6A15B]" />
          <p className="font-display text-[clamp(12px,5.7cqw,60px)] leading-[1.02] font-semibold">
            Showroom finish.
            <br />
            <span className="text-[#C6A15B]">Every time.</span>
          </p>
          <span className="mt-3 block h-1.5 w-3/4 rounded bg-white/15" />
          <span className="mt-1.5 block h-1.5 w-1/2 rounded bg-white/10" />
        </div>
        {/* Stylized car silhouette with light sweep */}
        <svg viewBox="0 0 400 160" className="absolute right-[2%] bottom-[18%] w-[62%]">
          <defs>
            <linearGradient id="car-body" x1="0" x2="1">
              <stop offset="0" stopColor="#1c1d21" />
              <stop offset="0.55" stopColor="#3a3b40" />
              <stop offset="1" stopColor="#121316" />
            </linearGradient>
            <linearGradient id="car-sweep" x1="0" x2="1">
              <stop offset="0" stopColor="#E5C98B" stopOpacity="0" />
              <stop offset="0.5" stopColor="#E5C98B" stopOpacity="0.9" />
              <stop offset="1" stopColor="#E5C98B" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse cx="200" cy="146" rx="180" ry="8" fill="#000" opacity="0.6" />
          <path
            d="M20 120 Q30 92 80 86 L140 60 Q200 40 270 58 L330 84 Q378 92 384 118 L384 128 L20 128 Z"
            fill="url(#car-body)"
          />
          <path d="M150 64 Q205 48 262 62 L300 84 L128 86 Z" fill="#0b0c0e" opacity="0.85" />
          <path d="M40 100 Q200 70 370 100" stroke="url(#car-sweep)" strokeWidth="2.5" fill="none" />
          <circle cx="104" cy="128" r="22" fill="#08090a" stroke="#2d2e33" strokeWidth="4" />
          <circle cx="306" cy="128" r="22" fill="#08090a" stroke="#2d2e33" strokeWidth="4" />
          <circle cx="104" cy="128" r="8" fill="#C6A15B" opacity="0.7" />
          <circle cx="306" cy="128" r="8" fill="#C6A15B" opacity="0.7" />
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-[2%] px-[5%] pb-[4%]">
        {["Essential", "Signature", "Ceramic"].map((t, i) => (
          <div
            key={t}
            className={`rounded-md border p-[6%] ${i === 1 ? "border-[#C6A15B]/70 bg-[#C6A15B]/10" : "border-white/10 bg-white/[0.03]"}`}
          >
            <p className="text-[clamp(5px,1.8cqw,18px)] font-semibold tracking-widest text-white/80 uppercase">{t}</p>
            <span className="mt-1.5 block h-1 w-2/3 rounded bg-white/15" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* --- Luxury e-commerce: architectural objects & lighting ------------ */
const objectTiles: { bg: string; label: string; svg: React.ReactNode }[] = [
  {
    bg: "#D9D3C6",
    label: "Vessel",
    svg: <path d="M40 18 Q30 40 32 62 Q34 82 50 84 Q66 82 68 62 Q70 40 60 18 Z" fill="#6B5236" />,
  },
  {
    bg: "#C9BFAE",
    label: "Lounge chair",
    svg: (
      <g fill="#2A2927">
        <path d="M22 30 Q22 22 30 22 L44 22 Q50 22 50 30 L52 58 L24 58 Z" />
        <rect x="20" y="56" width="62" height="12" rx="4" />
        <rect x="26" y="68" width="3" height="16" />
        <rect x="73" y="68" width="3" height="16" />
      </g>
    ),
  },
  {
    bg: "#E6E0D4",
    label: "Task lamp",
    svg: (
      <g stroke="#2A2927" strokeWidth="3" fill="none">
        <path d="M34 84 L66 84" />
        <path d="M44 84 L40 50 L62 30" />
        <path d="M56 22 L74 36 L66 44 Z" fill="#6B5236" stroke="none" />
      </g>
    ),
  },
  {
    bg: "#8F7556",
    label: "Oak stool",
    svg: (
      <g fill="#2A2927">
        <rect x="26" y="36" width="48" height="10" rx="3" />
        <rect x="32" y="46" width="5" height="38" />
        <rect x="63" y="46" width="5" height="38" />
        <rect x="32" y="66" width="36" height="3" />
      </g>
    ),
  },
];

function Luxury() {
  return (
    <div className="flex h-full flex-col bg-[#EDE8DE] text-[#2A2927]">
      <div className="flex items-center justify-between border-b border-[#2A2927]/10 px-[5%] py-[2.5%]">
        <div className="flex gap-2">
          <span className="h-[3px] w-5 rounded bg-[#2A2927]/40" />
          <span className="h-[3px] w-5 rounded bg-[#2A2927]/40" />
        </div>
        <span className="font-display text-[clamp(8px,3.3cqw,32px)] tracking-[0.25em] whitespace-nowrap">HALDEN &amp; VALE</span>
        <span className="relative size-[clamp(8px,2.6cqw,28px)] rounded-sm border border-[#2A2927]/60">
          <span className="absolute -top-1 -right-1 size-1.5 rounded-full bg-[#C6A15B]" />
        </span>
      </div>
      <div className="grid flex-1 grid-cols-5 gap-[3%] p-[4%]">
        <div className="col-span-2 flex flex-col justify-center">
          <p className="text-[clamp(5px,1.7cqw,18px)] tracking-[0.3em] text-[#6B5236] uppercase">Slow design</p>
          <p className="mt-2 font-display text-[clamp(12px,5.2cqw,56px)] leading-[1.02] italic">
            Objects built
            <br />
            to be lived with.
          </p>
          <span className="mt-3 inline-block w-fit border-b border-[#2A2927] pb-0.5 text-[clamp(5px,1.8cqw,18px)] tracking-[0.2em] uppercase">
            Curated pieces
          </span>
        </div>
        <div className="relative col-span-3 overflow-hidden rounded-sm bg-gradient-to-b from-[#2A2927] to-[#3a332b]">
          {/* Stylized globe pendant with warm glow */}
          <svg viewBox="0 0 200 160" className="absolute inset-0 m-auto h-[90%] w-[90%]">
            <defs>
              <radialGradient id="hv-glow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0" stopColor="#E5C98B" stopOpacity="0.55" />
                <stop offset="1" stopColor="#E5C98B" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="hv-globe" cx="0.4" cy="0.35" r="0.7">
                <stop offset="0" stopColor="#FFF3D6" />
                <stop offset="0.6" stopColor="#E5C98B" />
                <stop offset="1" stopColor="#B88E52" />
              </radialGradient>
            </defs>
            <line x1="100" y1="0" x2="100" y2="58" stroke="#6B5236" strokeWidth="1.5" />
            <rect x="94" y="56" width="12" height="8" rx="1.5" fill="#6B5236" />
            <circle cx="100" cy="96" r="70" fill="url(#hv-glow)" />
            <circle cx="100" cy="96" r="32" fill="url(#hv-globe)" />
            <ellipse cx="100" cy="152" rx="60" ry="4" fill="#E5C98B" opacity="0.12" />
          </svg>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-[2%] px-[4%] pb-[4%]">
        {objectTiles.map((t) => (
          <div key={t.label}>
            <div className="aspect-square rounded-sm" style={{ background: t.bg }}>
              <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label={t.label}>
                {t.svg}
              </svg>
            </div>
            <span className="mt-1 block h-1 w-3/4 rounded bg-[#2A2927]/25" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* --- Luxury horology: 3D tourbillon configurator --------------------- */
function Horology() {
  const indices = Array.from({ length: 12 }, (_, i) => i).filter((i) => i !== 6);
  return (
    <div className="relative flex h-full flex-col bg-[#070709] text-[#F3EEE3]">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 45% 60% at 62% 52%, rgba(212,175,55,0.16), transparent 70%)" }}
      />
      <div className="relative flex items-center justify-between px-[5%] py-[3%]">
        <span className="font-display text-[clamp(6px,2.4cqw,22px)] tracking-[0.35em] whitespace-nowrap">VESPERA</span>
        <div className="flex gap-[6%]">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-[3px] w-6 rounded bg-white/20" />
          ))}
        </div>
        <span className="rounded-full border border-[#D4AF37]/70 px-2 py-0.5 text-[clamp(5px,1.7cqw,18px)] tracking-widest text-[#D4AF37]">
          RESERVE
        </span>
      </div>
      <div className="relative grid flex-1 grid-cols-[1fr_1.1fr_0.8fr] items-center gap-[3%] px-[5%]">
        <div>
          <p className="text-[clamp(5px,1.6cqw,16px)] tracking-[0.3em] text-[#D4AF37] uppercase">Caliber 01</p>
          <p className="mt-2 font-display text-[clamp(11px,4.6cqw,50px)] leading-[1.02]">
            Time, held in
            <br />
            <span className="text-[#D4AF37] italic">suspension.</span>
          </p>
          <span className="mt-3 block h-1.5 w-5/6 rounded bg-white/15" />
          <span className="mt-1.5 block h-1.5 w-1/2 rounded bg-white/10" />
        </div>
        {/* Stylised tourbillon watch */}
        <svg viewBox="0 0 200 200" className="w-full">
          <defs>
            <linearGradient id="vh-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F5E3A6" />
              <stop offset="0.5" stopColor="#D4AF37" />
              <stop offset="1" stopColor="#7A5C16" />
            </linearGradient>
            <radialGradient id="vh-dial" cx="0.4" cy="0.35" r="0.75">
              <stop offset="0" stopColor="#2F4E9A" />
              <stop offset="0.6" stopColor="#101C42" />
              <stop offset="1" stopColor="#060B1C" />
            </radialGradient>
            <linearGradient id="vh-strap" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#3B2618" />
              <stop offset="1" stopColor="#1A100A" />
            </linearGradient>
          </defs>
          <rect x="72" y="0" width="56" height="44" rx="6" fill="url(#vh-strap)" />
          <rect x="72" y="156" width="56" height="44" rx="6" fill="url(#vh-strap)" />
          <rect x="66" y="30" width="10" height="26" rx="3" fill="url(#vh-gold)" />
          <rect x="124" y="30" width="10" height="26" rx="3" fill="url(#vh-gold)" />
          <rect x="66" y="144" width="10" height="26" rx="3" fill="url(#vh-gold)" />
          <rect x="124" y="144" width="10" height="26" rx="3" fill="url(#vh-gold)" />
          <rect x="164" y="93" width="12" height="14" rx="2" fill="url(#vh-gold)" />
          <circle cx="100" cy="100" r="68" fill="url(#vh-gold)" />
          <circle cx="100" cy="100" r="66" fill="none" stroke="#7A5C16" strokeWidth="2" strokeDasharray="1.5 2" />
          <circle cx="100" cy="100" r="58" fill="url(#vh-dial)" />
          {indices.map((i) => {
            const a = (i / 12) * Math.PI * 2;
            const x = 100 + Math.sin(a) * 47;
            const y = 100 - Math.cos(a) * 47;
            return (
              <rect key={i} x={x - 1.5} y={y - 5} width="3" height="10" rx="1" fill="#F5D98A" transform={`rotate(${i * 30} ${x} ${y})`} />
            );
          })}
          <text x="100" y="80" textAnchor="middle" fontSize="8" letterSpacing="2" fill="#ECE2C8" fontFamily="Georgia, serif">
            VESPERA
          </text>
          {/* tourbillon aperture */}
          <circle cx="100" cy="126" r="18" fill="#0B0D12" stroke="url(#vh-gold)" strokeWidth="2" />
          <circle cx="100" cy="126" r="12" fill="none" stroke="#E3C06A" strokeWidth="1.5" />
          <path d="M100 114 L100 138 M89.6 120 L110.4 132 M89.6 132 L110.4 120" stroke="#E3C06A" strokeWidth="1.2" />
          <circle cx="100" cy="126" r="2" fill="#B0102A" />
          {/* hands */}
          <path d="M100 100 L128 74" stroke="#F5D98A" strokeWidth="3" strokeLinecap="round" />
          <path d="M100 100 L86 62" stroke="#F5D98A" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="100" cy="100" r="3" fill="#F5D98A" />
          <ellipse cx="78" cy="68" rx="22" ry="10" fill="#fff" opacity="0.08" transform="rotate(-30 78 68)" />
        </svg>
        {/* Material studio panel */}
        <div className="rounded-md border border-white/10 bg-white/[0.04] p-[8%]">
          <p className="text-[clamp(4px,1.4cqw,14px)] tracking-[0.25em] text-white/50 uppercase">Case</p>
          <div className="mt-1.5 flex gap-1.5">
            {["#D4AF37", "#B8BCC1", "#1D1D22"].map((c, i) => (
              <span
                key={c}
                className={`size-[clamp(6px,2.4cqw,22px)] rounded-full ${i === 0 ? "ring-1 ring-[#D4AF37] ring-offset-1 ring-offset-[#070709]" : "ring-1 ring-white/20"}`}
                style={{ background: c }}
              />
            ))}
          </div>
          <p className="mt-[10%] text-[clamp(4px,1.4cqw,14px)] tracking-[0.25em] text-white/50 uppercase">Dial</p>
          <div className="mt-1.5 flex gap-1.5">
            {["#1A2C66", "#0B5D3B", "#D8DDE2"].map((c) => (
              <span key={c} className="size-[clamp(6px,2.4cqw,22px)] rounded-full ring-1 ring-white/20" style={{ background: c }} />
            ))}
          </div>
          <span className="mt-[12%] flex items-center justify-between rounded-full border border-white/10 px-[8%] py-[5%]">
            <span className="text-[clamp(4px,1.4cqw,14px)] text-white/70">Exploded</span>
            <span className="h-[clamp(4px,1.4cqw,12px)] w-[clamp(8px,2.8cqw,24px)] rounded-full bg-[#D4AF37]" />
          </span>
        </div>
      </div>
      <div className="relative flex items-center justify-between px-[5%] pb-[4%]">
        <span className="font-display text-[clamp(7px,2.6cqw,26px)] text-white/90">$11,800 CAD</span>
        <span className="rounded-full bg-gradient-to-r from-[#F0D88D] to-[#D4AF37] px-[3%] py-[1%] text-[clamp(4px,1.5cqw,15px)] font-semibold tracking-widest text-black">
          REQUEST ALLOCATION
        </span>
      </div>
    </div>
  );
}

/* --- Corporate business --------------------------------------------- */
function Corporate() {
  return (
    <div className="flex h-full flex-col bg-[#0F1B2D] text-white">
      <div className="flex items-center justify-between px-[5%] py-[3%]">
        <span className="flex items-center gap-1.5 text-[clamp(6px,2.2cqw,22px)] font-semibold tracking-wide">
          <span className="size-2.5 rotate-45 border border-[#C6A15B]" />
          Harbourline
        </span>
        <div className="flex gap-3">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="h-[3px] w-5 rounded bg-white/25" />
          ))}
        </div>
        <span className="rounded border border-[#C6A15B] px-2 py-0.5 text-[clamp(5px,1.7cqw,18px)] text-[#E5C98B]">
          Consultation
        </span>
      </div>
      <div className="grid flex-1 grid-cols-2 items-center gap-[4%] px-[5%]">
        <div>
          <p className="text-[clamp(5px,1.7cqw,18px)] tracking-[0.25em] text-[#C6A15B] uppercase">Advisory · Toronto</p>
          <p className="mt-2 font-display text-[clamp(12px,5.3cqw,56px)] leading-[1.05]">
            Clarity for complex decisions.
          </p>
          <span className="mt-3 block h-1.5 w-5/6 rounded bg-white/15" />
          <span className="mt-1.5 block h-1.5 w-2/3 rounded bg-white/10" />
        </div>
        {/* Abstract chart */}
        <svg viewBox="0 0 200 120" className="w-full">
          {[20, 50, 80, 110].map((y) => (
            <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#ffffff" strokeOpacity="0.07" />
          ))}
          {[
            [14, 70],
            [44, 55],
            [74, 62],
            [104, 40],
            [134, 46],
            [164, 24],
          ].map(([x, h], i) => (
            <rect key={i} x={x} y={h} width="18" height={110 - h} rx="2" fill="#E9EDF2" opacity={0.08 + i * 0.04} />
          ))}
          <path d="M23 66 L53 50 L83 58 L113 36 L143 42 L173 18" fill="none" stroke="#C6A15B" strokeWidth="2.5" />
          <circle cx="173" cy="18" r="4" fill="#E5C98B" />
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-[2%] bg-[#E9EDF2] px-[5%] py-[3%]">
        {["Strategy", "Transactions", "Governance"].map((t) => (
          <div key={t} className="border-l-2 border-[#C6A15B] pl-2">
            <p className="text-[clamp(5px,1.8cqw,20px)] font-semibold text-[#0F1B2D]">{t}</p>
            <span className="mt-1 block h-1 w-3/4 rounded bg-[#0F1B2D]/20" />
          </div>
        ))}
      </div>
    </div>
  );
}
