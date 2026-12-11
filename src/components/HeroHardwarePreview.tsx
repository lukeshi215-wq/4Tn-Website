import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Layers, Cpu, Wrench, CheckCircle2 } from 'lucide-react';

interface PartDetail {
  id: string;
  name: string;
  material: string;
  role: string;
  specs: string;
  icon: typeof ShieldCheck;
  highlightCoordinates: { x: number; y: number };
}

const parts: PartDetail[] = [
  {
    id: 'tpu-core',
    name: 'Scraping Core',
    material: 'Flexible TPU (Durometer calibrated)',
    role: 'Conforms to curved automotive windshields to fracture frost and snow without etching safety glass.',
    specs: 'Cold-crack resistant down to -30°C',
    icon: ShieldCheck,
    highlightCoordinates: { x: 260, y: 155 },
  },
  {
    id: 'abs-backbone',
    name: 'Rigid Backbone',
    material: 'High-Impact ABS Polymer',
    role: 'Distributes uniform downward wiper arm tension across the entire blade length under sub-zero highway wind loads.',
    specs: 'UV-stabilized & impact-resistant',
    icon: Layers,
    highlightCoordinates: { x: 230, y: 105 },
  },
  {
    id: 'hinges',
    name: 'Dual Articulating Hinges',
    material: '304 Stainless Steel',
    role: 'Allows multi-axis micro-pivot movement to maintain optimal scraping angle on windshield curves during each wiper stroke.',
    specs: 'Salt & corrosion proof',
    icon: Cpu,
    highlightCoordinates: { x: 140, y: 115 },
  },
  {
    id: 'clip',
    name: 'Universal Wiper Clip',
    material: 'Reinforced Snap Bracket',
    role: 'Quick tool-free mounting bracket engineered to secure onto standard OEM wiper arms in under 60 seconds.',
    specs: 'Standard J-hook & arm compatible',
    icon: Wrench,
    highlightCoordinates: { x: 80, y: 80 },
  },
];

export default function HeroHardwarePreview() {
  const [activePartId, setActivePartId] = useState<string>('tpu-core');
  const activePart = parts.find((p) => p.id === activePartId) || parts[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative w-full max-w-xl mx-auto lg:ml-auto lg:mr-0"
    >
      {/* Ambient background glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-r from-brand-primary/20 via-sky-400/20 to-brand-navy/20 blur-xl opacity-75"
      />

      <div className="relative rounded-[2rem] border border-brand-primary/20 bg-white/95 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
        {/* Header telemetry / status bar */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider text-slate-600 uppercase">
              CAD Architecture v1.2
            </span>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-medium text-slate-600">
            Automotive Attachment Concept
          </span>
        </div>

        {/* Schematic Canvas */}
        <div className="relative rounded-2xl border border-slate-200/80 bg-gradient-to-b from-slate-900 to-[#0A1628] p-5 text-white overflow-hidden shadow-inner">
          {/* Subtle grid pattern background */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle, #38BDF8 1px, transparent 1px)',
              backgroundSize: '18px 18px',
            }}
          />

          <div className="relative z-10 flex items-center justify-between text-xs text-sky-200/70 font-mono mb-2">
            <span>FIGURE 1.0 — ATTACHMENT PROFILE</span>
            <span className="text-[10px] text-sky-300/80">INTERACTIVE DIAGRAM</span>
          </div>

          {/* SVG Schematic diagram */}
          <div className="relative h-44 sm:h-52 w-full flex items-center justify-center">
            <svg
              viewBox="0 0 400 200"
              className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
              aria-label="Schematic diagram of the 4Tn Rapid Frost Remover"
            >
              <defs>
                <linearGradient id="tpuGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0284C7" />
                  <stop offset="50%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#7DD3FC" />
                </linearGradient>
                <linearGradient id="absGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1E293B" />
                  <stop offset="50%" stopColor="#334155" />
                  <stop offset="100%" stopColor="#1E293B" />
                </linearGradient>
                <linearGradient id="steelGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#CBD5E1" />
                  <stop offset="50%" stopColor="#94A3B8" />
                  <stop offset="100%" stopColor="#64748B" />
                </linearGradient>
              </defs>

              {/* Wiper arm reference line */}
              <path
                d="M 20 60 L 95 75 L 140 85"
                stroke="#64748B"
                strokeWidth="4"
                strokeDasharray="4 4"
                fill="none"
              />
              <text x="25" y="50" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                OEM Wiper Arm
              </text>

              {/* Clip Base */}
              <g
                className="cursor-pointer transition-opacity"
                onClick={() => setActivePartId('clip')}
              >
                <rect
                  x="70"
                  y="70"
                  width="36"
                  height="26"
                  rx="6"
                  fill="url(#absGradient)"
                  stroke={activePartId === 'clip' ? '#38BDF8' : '#475569'}
                  strokeWidth={activePartId === 'clip' ? '2.5' : '1.5'}
                />
                <circle cx="88" cy="83" r="4" fill="#94A3B8" />
              </g>

              {/* Stainless Steel Hinges */}
              <g
                className="cursor-pointer"
                onClick={() => setActivePartId('hinges')}
              >
                {/* Hinge 1 */}
                <rect
                  x="125"
                  y="102"
                  width="28"
                  height="16"
                  rx="4"
                  fill="url(#steelGradient)"
                  stroke={activePartId === 'hinges' ? '#38BDF8' : '#94A3B8'}
                  strokeWidth={activePartId === 'hinges' ? '2.5' : '1.5'}
                />
                <circle cx="139" cy="110" r="3" fill="#1E293B" />

                {/* Hinge 2 */}
                <rect
                  x="285"
                  y="102"
                  width="28"
                  height="16"
                  rx="4"
                  fill="url(#steelGradient)"
                  stroke={activePartId === 'hinges' ? '#38BDF8' : '#94A3B8'}
                  strokeWidth={activePartId === 'hinges' ? '2.5' : '1.5'}
                />
                <circle cx="299" cy="110" r="3" fill="#1E293B" />
              </g>

              {/* ABS Rigid Backbone (Curved top bar) */}
              <g
                className="cursor-pointer"
                onClick={() => setActivePartId('abs-backbone')}
              >
                <path
                  d="M 95 98 C 160 88, 280 88, 355 98 L 350 118 C 280 110, 160 110, 100 118 Z"
                  fill="url(#absGradient)"
                  stroke={activePartId === 'abs-backbone' ? '#38BDF8' : '#64748B'}
                  strokeWidth={activePartId === 'abs-backbone' ? '2.5' : '1.5'}
                />
              </g>

              {/* Flexible TPU Scraping Core (Bottom blade) */}
              <g
                className="cursor-pointer"
                onClick={() => setActivePartId('tpu-core')}
              >
                <path
                  d="M 100 120 C 165 114, 275 114, 348 120 L 358 148 C 280 144, 160 144, 90 148 Z"
                  fill="url(#tpuGradient)"
                  stroke={activePartId === 'tpu-core' ? '#FFFFFF' : '#38BDF8'}
                  strokeWidth={activePartId === 'tpu-core' ? '2.5' : '1.5'}
                />
                {/* Scraping serrated micro-edge */}
                <line
                  x1="92"
                  y1="147"
                  x2="356"
                  y2="147"
                  stroke="#E0F2FE"
                  strokeWidth="2"
                  strokeDasharray="6 3"
                />
              </g>

              {/* Dynamic hotspot marker */}
              <circle
                cx={activePart.highlightCoordinates.x}
                cy={activePart.highlightCoordinates.y}
                r="7"
                fill="#38BDF8"
                className="animate-ping opacity-60"
              />
              <circle
                cx={activePart.highlightCoordinates.x}
                cy={activePart.highlightCoordinates.y}
                r="4.5"
                fill="#FFFFFF"
                stroke="#0284C7"
                strokeWidth="2"
              />
            </svg>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-1">
            <span>Tap parts or tabs below to inspect</span>
            <span className="text-sky-400 font-medium">{activePart.material}</span>
          </div>
        </div>

        {/* Component Selector Tabs */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {parts.map((part) => {
            const isSelected = part.id === activePartId;
            return (
              <button
                key={part.id}
                onClick={() => setActivePartId(part.id)}
                type="button"
                className={`flex flex-col items-center rounded-xl px-2.5 py-2 text-center transition-all ${
                  isSelected
                    ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/30 ring-2 ring-brand-primary/20'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/60'
                }`}
              >
                <span className="text-xs font-semibold leading-tight">{part.name}</span>
                <span
                  className={`mt-0.5 text-[10px] leading-tight ${
                    isSelected ? 'text-sky-100' : 'text-slate-500'
                  }`}
                >
                  {part.id === 'tpu-core'
                    ? 'TPU'
                    : part.id === 'abs-backbone'
                    ? 'ABS'
                    : part.id === 'hinges'
                    ? 'Steel'
                    : 'J-Hook'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Part Detail Card */}
        <div className="mt-4 min-h-[96px] rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePart.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-sm font-bold text-brand-dark">
                  <CheckCircle2 className="h-4 w-4 text-brand-primary" />
                  {activePart.name}
                </span>
                <span className="font-mono text-[11px] font-semibold text-brand-primary bg-brand-light px-2 py-0.5 rounded-md">
                  {activePart.specs}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 font-normal">
                {activePart.role}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Three quick engineering metrics */}
        <div className="mt-4 grid grid-cols-3 divide-x divide-slate-200 border-t border-slate-100 pt-4 text-center">
          <div className="px-2">
            <div className="text-xs font-bold text-brand-dark">Tool-Free</div>
            <div className="text-[11px] text-slate-500">Snap-on mount</div>
          </div>
          <div className="px-2">
            <div className="text-xs font-bold text-brand-dark">Glass Safe</div>
            <div className="text-[11px] text-slate-500">Non-scratch TPU</div>
          </div>
          <div className="px-2">
            <div className="text-xs font-bold text-brand-dark">-25°C Rated</div>
            <div className="text-[11px] text-slate-500">Sub-zero durable</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
