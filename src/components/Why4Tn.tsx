import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Users, Globe } from 'lucide-react';

const goals = [
  {
    icon: Sparkles,
    title: 'Practical Innovation',
    description:
      'We focus on solving real, everyday problems with thoughtful engineering rather than unnecessary complexity.',
  },
  {
    icon: ShieldCheck,
    title: 'Everyday Convenience',
    description:
      'Our goal is to make winter mornings a little easier for drivers dealing with ice and snow buildup.',
  },
  {
    icon: Users,
    title: 'Thoughtful Engineering',
    description:
      'Every design choice is made with practicality, durability, and accessibility in mind.',
  },
  {
    icon: Globe,
    title: 'Winter-Focused Design',
    description:
      'Built specifically for the challenges of cold weather and frozen vehicle surfaces.',
  },
];

export default function Why4Tn() {
  return (
    <section id="why" className="section bg-brand-light">
      <div className="container relative">
        <div className="section-box relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="section-label">Why 4Tn?</span>
            <h2 className="h2 text-brand-dark mb-8 text-balance">
              Designed Around a Simple Idea. Built for a Real Problem.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {goals.map((goal, i) => {
              const Icon = goal.icon;
              return (
                <motion.div
                  key={goal.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group p-7 rounded-2xl info-card flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-brand-light border border-brand-primary/15 flex items-center justify-center text-brand-primary mb-5 shadow-sm group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="text-brand-dark font-bold mb-2.5 text-lg tracking-tight">{goal.title}</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {goal.description}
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
