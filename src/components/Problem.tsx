import { motion } from 'framer-motion';
import { Snowflake, Clock, AlertCircle } from 'lucide-react';

const problems = [
  {
    icon: Snowflake,
    title: 'Frozen Buildup',
    description:
      'Ice and snow can accumulate around windshield wipers, leaving drivers with a messy, time-consuming cleanup before they can safely drive.',
  },
  {
    icon: Clock,
    title: 'Lost Time',
    description:
      'Clearing winter buildup adds another task to already busy mornings, forcing drivers to spend extra time outside in the cold.',
  },
  {
    icon: AlertCircle,
    title: 'Everyday Frustration',
    description:
      'Conventional windshield wipers are not necessarily designed to make removing accumulated ice and snow convenient.',
  },
];

export default function Problem() {
  return (
    <section id="problem" className="section bg-brand-light">
      <div className="container">
        <div className="section-box">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="section-label">The Problem</span>
            <h2 className="h2 mb-6 text-balance">
              Winter Mornings Shouldn&rsquo;t Be a Struggle.
            </h2>
            <p className="text-brand-dark text-lg">
              During winter, ice and snow can accumulate on windshield wipers, making vehicle preparation
              frustrating and time-consuming. Drivers often have to manually deal with frozen buildup before
              they can comfortably begin their journeys.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {problems.map((problem, i) => {
              const Icon = problem.icon;
              return (
                <motion.div
                  key={problem.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="problem-card p-8 sm:p-10 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-brand-light border border-brand-primary/15 flex items-center justify-center text-brand-primary mb-6 shadow-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-brand-dark tracking-tight">{problem.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {problem.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
