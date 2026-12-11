import { motion } from 'framer-motion';
import { Anchor, RefreshCw, Scissors } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Attach',
    icon: Anchor,
    description:
      'The Rapid Frost Remover is designed to attach to a compatible windshield wiper.',
  },
  {
    number: '02',
    title: 'Adapt',
    icon: RefreshCw,
    description:
      'Its passive dual-hinge concept is intended to help the attachment adapt to movement and different contact conditions.',
  },
  {
    number: '03',
    title: 'Scrape',
    icon: Scissors,
    description:
      'The integrated scraping core is designed to help remove accumulated ice and snow.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section bg-brand-light">
      <div className="container">
        <div className="section-box">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="section-label">How It Works</span>
            <h2 className="h2 mb-8 text-balance">
              Designed for Simple, Intuitive Use.
            </h2>
            <p className="text-brand-dark text-lg">
              Three steps to help clear winter buildup from your windshield wiper.
            </p>
          </div>

          <div className="relative grid md:grid-cols-3 gap-6 sm:gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="group relative info-card rounded-3xl p-8 sm:p-9 flex flex-col items-center text-center"
                >
                  <div className="w-14 h-14 rounded-2xl bg-brand-light border border-brand-primary/20 flex items-center justify-center mb-6 shadow-sm text-brand-primary">
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center text-xs font-bold mb-4 shadow-sm">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-brand-dark tracking-tight">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
