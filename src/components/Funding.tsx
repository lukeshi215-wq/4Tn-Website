import Link from './ui/Link';
import { Target, Mail, Megaphone } from 'lucide-react';

const allocations = [
  {
    icon: Target,
    category: 'Prototype Development',
    min: 1000,
    max: 2500,
    description:
      'Developing, assembling, and testing our first working prototype.',
  },
  {
    icon: Mail,
    category: 'Packaging & Shipment Preparation',
    min: 500,
    max: 500,
    description:
      'Preparing suitable packaging and organizing shipment-related requirements.',
  },
  {
    icon: Megaphone,
    category: 'Marketing',
    min: 500,
    max: 2000,
    description:
      'Introducing the product, building awareness, and reaching potential customers.',
  },
];

const MAX_TOTAL = 5000;

export default function Funding() {
  return (
    <section id="funding" className="section bg-brand-light overflow-hidden relative">
      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="section-label">Funding</span>
          <h2 className="h2 text-brand-primary mb-6 text-balance">
            Help Us Bring the Rapid Frost Remover to Life.
          </h2>
          <p className="text-brand-primary text-lg">
            We&rsquo;re seeking initial funding to develop, assemble, and test our first prototype.
            Your support will help us turn an innovative idea into a tangible product.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-16">
          <div className="glass-card p-8 md:p-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Target className="w-5 h-5 text-brand-primary" />
              <span className="text-sm font-semibold text-brand-dark uppercase tracking-wider">
                Funding Goal
              </span>
            </div>
            <div className="flex items-baseline justify-center gap-2 mb-2">
              <span className="text-6xl lg:text-7xl font-sans font-extrabold tracking-tight text-brand-dark">
                $5,000
              </span>
            </div>
            <p className="text-brand-dark/80 text-sm">
              This is a funding goal &mdash; not money already raised. No funds have been collected yet.
            </p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto mb-16">
          <div className="flex items-baseline justify-between mb-4">
            <span className="text-base font-medium text-brand-dark">Fundraising Progress</span>
            <span className="text-base font-mono text-brand-dark">$0 / $5,000</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden border border-gray-200">
            <div
              className="h-full bg-brand-primary rounded-full transition-all duration-1000"
              style={{ width: '0%' }}
            />
          </div>
          <p className="text-sm text-brand-dark/80 mt-2 text-center font-medium">
            Progress starts at 0%. This is a goal, not funds already received.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left">
                <thead>
                  <tr>
                    <th className="px-6 py-4 text-sm font-semibold text-brand-dark uppercase tracking-wider border-b border-gray-100">
                      Funding Category
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-brand-dark uppercase tracking-wider border-b border-gray-100 text-right">
                      Estimated Allocation
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {allocations.map((a) => (
                    <tr key={a.category}>
                      <td className="px-6 py-4 text-brand-dark text-sm">
                        {a.category}
                      </td>
                      <td className="px-6 py-4 text-right text-brand-dark text-sm font-medium">
                        ${a.min.toLocaleString()}&ndash;${a.max.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-gray-50 font-semibold border-t-2 border-brand-primary/50">
                    <td className="px-6 py-4 text-brand-dark text-sm">
                      Total Estimated Funding
                    </td>
                    <td className="px-6 py-4 text-right text-brand-dark text-sm">
                      $2,000&ndash;$5,000
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-6 text-sm text-brand-dark/80 leading-relaxed max-w-lg font-medium">
              All amounts are preliminary estimates and subject to change based on actual development
              and production costs. The maximum allocation across all categories equals $5,000.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-6">
              {allocations.map((a) => {
                const Icon = a.icon;
                return (
                  <div key={a.category} className="space-y-3 info-card rounded-2xl bg-brand-primary p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-white shrink-0 mt-0.5">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{a.category}</h4>
                        <p className="text-white/90 text-sm leading-relaxed">
                          {a.description}
                        </p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2 overflow-hidden">
                      <div
                        className="h-full bg-brand-primary rounded-full"
                        style={{ width: `${(a.max / MAX_TOTAL) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="max-w-xl mx-auto mt-20 pt-12 border-t border-gray-200">
          <Link
            href="#contact"
            className="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            Support the 4Tn Project <span aria-hidden="true">→</span>
          </Link>
          <p className="mt-4 text-sm text-brand-dark/80 text-center font-medium">
            No payment processor or fundraising URL has been set up yet. This button is a placeholder
            that can be connected to a real fundraising platform when ready.
          </p>
        </div>
      </div>
    </section>
  );
}
