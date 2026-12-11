import { motion } from 'framer-motion';
import Link from './ui/Link';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section id="cta" className="section bg-brand-light relative overflow-hidden">
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[2.75rem] sm:text-[3.5rem] lg:text-[4rem] font-bold text-brand-dark leading-tight mb-8 text-balance tracking-tight"
          >
            Let&rsquo;s Make Winter Easier, Together.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-brand-dark text-xl leading-relaxed mb-12 max-w-lg mx-auto font-medium"
          >
            Help us take the next step toward bringing the Rapid Frost Remover to life.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/mission"
              className="btn-primary flex items-center justify-center gap-2"
            >
              Get Behind 4Tn <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/product"
              className="btn-primary flex items-center justify-center gap-2"
            >
              Learn More <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
