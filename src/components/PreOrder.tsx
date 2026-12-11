import { motion } from 'framer-motion';
import { Mail, Sparkles } from 'lucide-react';

const preorderEmail = 'mailto:4tnnecinayes@gmail.com?subject=Rapid%20Frost%20Remover%20Preorder%20Inquiry&body=Hi%2C%20I%E2%80%99m%20interested%20in%20pre-ordering%20the%20Rapid%20Frost%20Remover.%20Please%20share%20more%20details.';

export default function PreOrder() {
  return (
    <section id="preorder" aria-labelledby="preorder-heading" className="relative scroll-mt-24 overflow-hidden bg-brand-light py-16 sm:py-20">
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-ice/40 blur-3xl" />
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-4xl rounded-3xl border border-brand-primary/15 bg-brand-light px-6 py-10 text-center shadow-premium sm:px-12 sm:py-14"
        >
          <span className="section-label mb-5">
            <Sparkles aria-hidden="true" className="h-4 w-4" /> Coming soon
          </span>
          <h2 id="preorder-heading" className="mb-4 text-3xl font-bold leading-tight text-brand-dark sm:text-4xl">
            Be First in Line for Easier Winter Mornings
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-brand-dark/80">
            Interested in the Rapid Frost Remover? Send us a note to start a preorder conversation and get updates.
          </p>
          <a
            href={preorderEmail}
            className="group inline-flex min-h-16 w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-brand-primary px-8 py-5 text-xl font-bold text-white shadow-[0_0_0_1px_rgba(7,92,170,0.18),0_10px_30px_rgba(7,92,170,0.28),0_0_34px_rgba(7,120,232,0.32)] transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:shadow-[0_0_0_1px_rgba(7,92,170,0.24),0_14px_36px_rgba(7,92,170,0.36),0_0_48px_rgba(7,120,232,0.48)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-primary/30 focus-visible:ring-offset-2"
          >
            <Mail aria-hidden="true" className="h-6 w-6 text-white transition-transform group-hover:scale-110" />
            Email to Pre-Order
          </a>
          <p className="mt-4 text-sm text-brand-dark/60">Your email app will open with a ready-to-send message.</p>
        </motion.div>
      </div>
    </section>
  );
}
