import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Shield, Clock, Flame, Wind, Sparkles } from 'lucide-react';

interface ComparisonRow {
  dimension: string;
  icon: typeof Clock;
  traditional: {
    title: string;
    description: string;
  };
  rapidFrost: {
    title: string;
    description: string;
  };
}

const comparisonData: ComparisonRow[] = [
  {
    dimension: 'Morning Routine',
    icon: Clock,
    traditional: {
      title: '10–15 Min Standing in Cold',
      description: 'Manually scraping frozen windshields in freezing sub-zero temperatures.',
    },
    rapidFrost: {
      title: 'Effortless Cabin Comfort',
      description: 'Start your vehicle and let the wiper-mounted attachment assist from inside.',
    },
  },
  {
    dimension: 'Glass Safety',
    icon: Shield,
    traditional: {
      title: 'Risk of Glass Scratching',
      description: 'Hard brittle hand-scrapers can pit tempered automotive windshield surfaces.',
    },
    rapidFrost: {
      title: 'Calibrated Shore TPU',
      description: 'Specially tuned polymer hardness breaks ice without etching automotive glass.',
    },
  },
  {
    dimension: 'Wiper Blade Wear',
    icon: Wind,
    traditional: {
      title: 'Torn Wiper Rubber',
      description: 'Dragging frozen rubber blades across jagged ice destroys wiper squeegees.',
    },
    rapidFrost: {
      title: 'Attachment Absorbs Contact',
      description: 'Dual stainless hinges absorb friction to protect the delicate OEM rubber edge.',
    },
  },
  {
    dimension: 'Convenience',
    icon: Flame,
    traditional: {
      title: 'Trunk Storage Hassle',
      description: 'Searching for cold, wet handheld scrapers rolling around in the trunk.',
    },
    rapidFrost: {
      title: '24/7 Always Attached',
      description: 'Pre-installed on wiper arm, aerodynamically contoured for all-weather driving.',
    },
  },
];

export default function ProductComparison() {
  const [activeTab, setActiveTab] = useState<'comparison' | 'specs'>('comparison');

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="relative w-full max-w-xl mx-auto lg:ml-auto lg:mr-0"
    >
      {/* Background glow accent */}
      <div
        aria-hidden="true"
        className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-tr from-brand-primary/15 via-sky-300/20 to-brand-navy/15 blur-xl opacity-80"
      />

      <div className="relative rounded-[2rem] border border-brand-primary/20 bg-white/95 p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
        {/* Header with mode switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-5 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-semibold text-brand-primary uppercase tracking-wider">
              <Sparkles className="w-3 h-3" /> Real-World Advantage
            </div>
            <h3 className="text-xl font-bold text-brand-dark mt-1">
              Conventional vs. 4Tn
            </h3>
          </div>

          <div className="flex rounded-xl bg-slate-100 p-1 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('comparison')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                activeTab === 'comparison'
                  ? 'bg-white text-brand-primary shadow-sm'
                  : 'text-slate-600 hover:text-brand-dark'
              }`}
            >
              Comparison
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('specs')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                activeTab === 'specs'
                  ? 'bg-white text-brand-primary shadow-sm'
                  : 'text-slate-600 hover:text-brand-dark'
              }`}
            >
              Quick Specs
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'comparison' ? (
            <motion.div
              key="comparison"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {comparisonData.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.dimension}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 transition-all hover:bg-slate-50 hover:border-brand-primary/30"
                  >
                    <div className="flex items-center gap-2 mb-2.5">
                      <div className="w-6 h-6 rounded-md bg-brand-light flex items-center justify-center text-brand-primary">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {item.dimension}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {/* Traditional */}
                      <div className="rounded-xl border border-red-100 bg-red-50/50 p-2.5">
                        <div className="flex items-center gap-1.5 text-red-700 font-semibold mb-1">
                          <X className="w-3.5 h-3.5 shrink-0" />
                          <span>Traditional Scraper</span>
                        </div>
                        <p className="text-slate-600 text-[11px] leading-relaxed">
                          {item.traditional.description}
                        </p>
                      </div>

                      {/* 4Tn Rapid Frost */}
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-2.5">
                        <div className="flex items-center gap-1.5 text-emerald-800 font-bold mb-1">
                          <Check className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                          <span>4Tn Rapid Frost</span>
                        </div>
                        <p className="text-emerald-900 text-[11px] leading-relaxed">
                          {item.rapidFrost.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="specs"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <div className="text-xs font-bold text-brand-dark mb-1">Flexible TPU Scraping Core</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Calibrated shore durometer designed to achieve optimal surface shear without damaging windshield tint or micro-coatings.
                </p>
                <div className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-brand-primary">
                  Thermal Rating: -30°C to +60°C
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <div className="text-xs font-bold text-brand-dark mb-1">High-Impact ABS Structural Backbone</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Rigid aerodynamic profile designed to channel wiper arm downforce uniformly across curved glass profiles.
                </p>
                <div className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-brand-primary">
                  Tensile Strength: 42 MPa (Impact resistant)
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
                <div className="text-xs font-bold text-brand-dark mb-1">304 Stainless Steel Dual Hinges</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Passive micro-articulation hinges that adapt to windshield curvature differences between driver and passenger sides.
                </p>
                <div className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-brand-primary">
                  Corrosion: 100% Road-Salt Proof
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Banner */}
        <div className="mt-6 flex items-center justify-between rounded-xl bg-brand-light p-3.5 border border-brand-primary/15 text-xs">
          <span className="font-semibold text-brand-dark">
            Winter Ready in Under 60 Seconds
          </span>
          <span className="font-mono text-[11px] font-bold text-brand-primary">
            Universal Snap-On Fit
          </span>
        </div>
      </div>
    </motion.div>
  );
}
