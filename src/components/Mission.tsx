import { motion } from 'framer-motion';

export default function Mission() {
  return (
    <section id="mission" className="section bg-brand-light relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-primary/5 rounded-full blur-[100px] -z-10" />

      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <span className="section-label mb-6 block">Our Mission</span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="h2 mb-8 text-balance"
          >
            Making Winter a Little Easier.
          </motion.h2>
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative pl-12 text-brand-dark text-lg leading-relaxed font-medium italic border-l-4 border-brand-primary bg-white p-8 rounded-r-3xl shadow-sm"
          >
            <span className="absolute -top-4 left-0 text-brand-primary text-4xl font-serif opacity-30">
              &ldquo;
            </span>
            At 4Tn LLC, we believe everyday problems deserve thoughtful solutions. Our goal is to develop
            practical automotive innovations that make life easier, starting with one of winter&rsquo;s
            most familiar frustrations: ice and snow buildup on windshield wipers.
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
