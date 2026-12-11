import { motion } from 'framer-motion';
import Link from './ui/Link';
import { Sparkles, Shield, ArrowRight } from 'lucide-react';
import HeroHardwarePreview from './HeroHardwarePreview';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative section overflow-hidden min-h-[75vh] lg:min-h-[85vh] flex items-center bg-brand-light"
    >
      {/* Decorative ambient gradients */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-brand-ice/25 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-24 items-center">
          {/* Left Column: Value Proposition */}
          <div className="space-y-6 text-left lg:col-span-6 xl:col-span-6 max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand-primary/20 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-sm"
            >
              <Sparkles className="w-4 h-4 text-brand-primary" />
              <span className="text-brand-primary text-xs font-bold uppercase tracking-wider">
                Winter Innovation &bull; Rapid Frost Remover
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-dark leading-[1.1] tracking-tight text-balance"
            >
              Winter Doesn&rsquo;t Have to Slow You Down.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-brand-dark/85 text-lg sm:text-xl leading-relaxed max-w-xl font-normal"
            >
              An innovative windshield wiper attachment engineered with flexible TPU and articulating hinges
              to scrape ice and clear packed snow — right from the comfort of your car.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <Link href="/product" className="btn-primary group flex items-center justify-center gap-2">
                <span>Explore Technical Specs</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/preorder" className="btn-outline flex items-center justify-center gap-2">
                <span>Join Pre-Order List</span>
              </Link>
            </motion.div>

            {/* Trust Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-y-2 gap-x-6 pt-4 text-xs font-medium text-brand-dark/70"
            >
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-brand-primary" /> Glass-Safe Shore TPU
              </span>
              <span className="flex items-center gap-1.5">
                &bull; Universal Wiper Clip
              </span>
              <span className="flex items-center gap-1.5">
                &bull; 60-Second Install
              </span>
            </motion.div>
          </div>

          {/* Right Column: Interactive Hardware Preview */}
          <div className="w-full lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end lg:pl-4 xl:pl-6">
            <HeroHardwarePreview />
          </div>
        </div>
      </div>
    </section>
  );
}
