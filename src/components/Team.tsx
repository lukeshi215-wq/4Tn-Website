import { motion } from 'framer-motion';
import { Briefcase, Code2, Cpu, TrendingUp, Compass, Sparkles, Shield, Users } from 'lucide-react';
import Link from './ui/Link';

interface TeamMember {
  name: string;
  role: string;
  department: string;
  initials: string;
  focus: string;
  icon: typeof Briefcase;
  executiveTier?: boolean;
}

const leadershipTeam: TeamMember[] = [
  {
    name: 'Steven-Yang Sun',
    role: 'Chief Executive Officer (CEO) & Co-Leader',
    department: 'Executive Leadership',
    initials: 'SS',
    focus: 'Guiding overall company vision, organizational strategy, and leading 4Tn LLC’s venture development.',
    icon: Compass,
    executiveTier: true,
  },
  {
    name: 'Luke Shi',
    role: 'Chief Operating Officer (COO) & Co-Leader',
    department: 'Operations & Strategy',
    initials: 'LS',
    focus: 'Overseeing day-to-day operations, project logistics, operational execution, and resource coordination.',
    icon: Briefcase,
    executiveTier: true,
  },
];

const technicalTeam: TeamMember[] = [
  {
    name: 'Yang Qi',
    role: 'Technical Lead & Head of Development',
    department: 'Software & Digital Infrastructure',
    initials: 'YQ',
    focus: 'Leading full-stack digital architecture, platform infrastructure, web technology, and digital engineering systems.',
    icon: Code2,
  },
  {
    name: 'Jilson Zou',
    role: 'Director of Engineering',
    department: 'Hardware & Mechanical Design',
    initials: 'J',
    focus: 'Directing mechanical CAD design, physical prototyping, hinge mechanism kinematics, and structural stress validation.',
    icon: Cpu,
  },
];

const growthTeam: TeamMember[] = [
  {
    name: 'Joy Saw',
    role: 'Head of Research & Marketing',
    department: 'Research & Strategy',
    initials: 'JS',
    focus: 'Leading market intelligence, customer discovery research, brand positioning, and target audience insights.',
    icon: TrendingUp,
  },
  {
    name: 'Trevor Zou',
    role: 'Market Research & Customer Relations Specialist',
    department: 'Customer Relations & Insights',
    initials: 'TZ',
    focus: 'Conducting demographic analysis, gathering end-user driver feedback, and supporting customer relation channels.',
    icon: Users,
  },
];

export default function Team() {
  return (
    <section id="team" className="section bg-brand-light min-h-[85vh] py-16 sm:py-24">
      <div className="container">
        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-primary/20 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-sm mb-4">
            <Sparkles className="w-4 h-4 text-brand-primary" />
            <span className="text-brand-primary text-xs font-bold uppercase tracking-wider">
              Meet the Innovators &bull; 4Tn LLC
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-brand-dark mb-6 tracking-tight text-balance">
            Leadership &amp; Executive Team
          </h1>
          <p className="text-brand-dark/85 text-lg sm:text-xl leading-relaxed font-normal">
            A multidisciplinary team dedicated to transforming winter mobility through pragmatic engineering,
            rigorous research, and thoughtful automotive design.
          </p>
        </div>

        {/* Section 1: Executive Co-Leaders */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-5 w-1 rounded-full bg-brand-primary" />
            <h2 className="text-xl sm:text-2xl font-bold text-brand-dark tracking-tight">
              Executive Leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {leadershipTeam.map((member, i) => {
              const Icon = member.icon;
              return (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="rounded-3xl border border-brand-primary/25 bg-white p-8 sm:p-10 shadow-lg relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                >
                  {/* Subtle decorative gradient pill in top corner */}
                  <div className="absolute top-0 right-0 h-28 w-28 bg-gradient-to-bl from-brand-ice/30 via-brand-primary/5 to-transparent rounded-bl-[4rem] pointer-events-none" />

                  <div className="flex items-start gap-5">
                    {/* Monogram avatar */}
                    <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-navy flex items-center justify-center text-white text-xl sm:text-2xl font-extrabold shadow-md shrink-0">
                      {member.initials}
                    </div>

                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-light px-2.5 py-0.5 text-[11px] font-bold font-mono text-brand-primary">
                        <Icon className="w-3 h-3" />
                        {member.department}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-brand-dark tracking-tight">
                        {member.name}
                      </h3>
                      <p className="text-sm font-semibold text-brand-primary">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 text-sm text-slate-600 leading-relaxed font-normal pt-4 border-t border-slate-100">
                    {member.focus}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Technical & Engineering Team */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-5 w-1 rounded-full bg-brand-primary" />
            <h2 className="text-xl sm:text-2xl font-bold text-brand-dark tracking-tight">
              Engineering &amp; Product Development
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {technicalTeam.map((member, i) => {
              const Icon = member.icon;
              return (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-slate-100 border border-slate-200/80 flex items-center justify-center text-brand-dark text-lg font-bold shadow-2xs shrink-0">
                      {member.initials}
                    </div>

                    <div className="space-y-1">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-slate-700">
                        <Icon className="w-3 h-3 text-brand-primary" />
                        {member.department}
                      </span>
                      <h3 className="text-xl font-bold text-brand-dark tracking-tight">
                        {member.name}
                      </h3>
                      <p className="text-sm font-semibold text-brand-primary">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm text-slate-600 leading-relaxed font-normal pt-4 border-t border-slate-100">
                    {member.focus}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Section 3: Research, Marketing & Customer Relations */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-5 w-1 rounded-full bg-brand-primary" />
            <h2 className="text-xl sm:text-2xl font-bold text-brand-dark tracking-tight">
              Research, Strategy &amp; Marketing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {growthTeam.map((member, i) => {
              const Icon = member.icon;
              return (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-md flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-start gap-3.5 mb-4">
                      <div className="h-12 w-12 rounded-2xl bg-brand-light/70 border border-brand-primary/15 flex items-center justify-center text-brand-primary text-base font-bold shadow-2xs shrink-0">
                        {member.initials}
                      </div>

                      <div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-mono font-medium text-slate-600 mb-1">
                          <Icon className="w-2.5 h-2.5 text-brand-primary" />
                          {member.department}
                        </span>
                        <h3 className="text-lg font-bold text-brand-dark tracking-tight leading-snug">
                          {member.name}
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs font-semibold text-brand-primary mb-3">
                      {member.role}
                    </p>

                    <p className="text-xs text-slate-600 leading-relaxed font-normal pt-3 border-t border-slate-100">
                      {member.focus}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Team Culture / Values Card */}
        <div className="rounded-3xl border border-brand-primary/15 bg-white/95 p-8 sm:p-12 shadow-sm text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-brand-light text-brand-primary mb-4">
            <Shield className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-brand-dark mb-4 tracking-tight">
            Our Shared Commitment
          </h3>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-8 font-normal">
            United by a passion for cold-weather engineering and practical hardware design, the 4Tn LLC team
            combines expertise across executive strategy, software systems, kinematics, and customer discovery
            to build products drivers can rely on when temperatures drop.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/product" className="btn-primary">
              Discover Our Product
            </Link>
            <Link href="/mission" className="btn-outline">
              Read Our Mission
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
