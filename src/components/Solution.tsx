import { ShieldCheck, Layers, Cpu, Wrench } from 'lucide-react';
import ProductComparison from './ProductComparison';

const features = [
  {
    icon: ShieldCheck,
    title: 'Scraping Core',
    subtitle: 'Flexible TPU (Durometer Tuned)',
    description:
      'A flexible TPU component designed for scraping accumulated ice and snow from the windshield without scratching glass.',
  },
  {
    icon: Layers,
    title: 'Rigid Backbone',
    subtitle: 'High-Impact ABS Polymer',
    description:
      'An ABS plastic structure designed to provide uniform downward pressure and maintain structural integrity in sub-zero winds.',
  },
  {
    icon: Cpu,
    title: 'Dual Hinges',
    subtitle: '304 Stainless Steel',
    description:
      'Passive stainless-steel hinges intended to allow multi-axis movement and seamless adaptation to windshield curvature.',
  },
  {
    icon: Wrench,
    title: 'Wiper Attachment',
    subtitle: 'Universal Tool-Free Clip',
    description:
      'An attachment concept designed to work alongside standard automotive windshield wipers with a 60-second snap-on mount.',
  },
];

export default function Solution() {
  return (
    <section id="product" className="section bg-brand-light">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Left Column: Solution Details */}
          <div className="lg:col-span-6 text-left">
            <span className="section-label mb-4 inline-block">Our Solution</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-6 text-balance tracking-tight">
              Introducing a Smarter Approach to Winter.
            </h2>
            <p className="text-brand-dark/85 text-lg mb-8 leading-relaxed max-w-lg font-normal">
              The Rapid Frost Remover is an innovative attachment designed to integrate with windshield
              wipers and provide a scraping function to help remove accumulated ice and snow from the comfort of your vehicle.
            </p>

            <div className="space-y-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex gap-4 p-3.5 rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur-sm transition-all hover:bg-white hover:border-brand-primary/30"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-light flex items-center justify-center text-brand-primary shrink-0 border border-brand-primary/15">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-sm text-brand-dark">{feature.title}</h4>
                        <span className="text-[10px] font-mono font-medium text-brand-primary bg-brand-light px-2 py-0.5 rounded-md">
                          {feature.subtitle}
                        </span>
                      </div>
                      <p className="text-xs text-brand-dark/75 mt-1 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/60">
              <p className="text-xs text-brand-dark/65 italic max-w-md">
                Design intentions shown are conceptual. These features represent planned engineering directions,
                subject to real-world prototype testing and cold-chamber validation.
              </p>
            </div>
          </div>

          {/* Right Column: Comparative Showcase */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <ProductComparison />
          </div>
        </div>
      </div>
    </section>
  );
}
