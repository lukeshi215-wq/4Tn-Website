import { Tag, Package, CheckCircle2, Sparkles, Shield, Clock } from 'lucide-react';

const components = [
  { name: 'Scraping Core (Flexible TPU)', cost: '$0.65' },
  { name: 'Rigid Backbone / Arm Clip (ABS Plastic)', cost: '$0.85' },
  { name: 'Passive Dual Hinges (Stainless Steel)', cost: '$0.42' },
  { name: 'Packaging (Recycled Cardboard)', cost: '$0.37' },
  { name: 'Labor / Factory Assembly', cost: '$0.45' },
];

export default function MaterialsCosts() {
  return (
    <section id="materials" className="section bg-brand-light">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-6">
            <div className="space-y-8">
              <div>
                <span className="section-label mb-4 block">
                  Product Materials &amp; Estimated Costs
                </span>
                <h2 className="h2 mb-6 text-balance">
                  Thoughtful Materials. Practical Design.
                </h2>
                <p className="text-brand-dark text-lg leading-relaxed max-w-lg">
                  The following figures are estimated component costs for approximately ONE windshield wiper
                  attachment. Our product is intended to be listed as a full set of two attachments.
                </p>
              </div>

              <div className="overflow-hidden rounded-3xl bg-brand-primary shadow-sm info-card">
                <table className="w-full text-left">
                  <thead>
                    <tr>
                      <th className="px-6 py-4 text-xs font-semibold text-white uppercase tracking-wider border-b border-white/20">
                        Component
                      </th>
                      <th className="px-6 py-4 text-xs font-semibold text-white uppercase tracking-wider border-b border-white/20 text-right">
                        Estimated Cost
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/20">
                    {components.map((c) => (
                      <tr key={c.name}>
                        <td className="px-6 py-4 text-white text-sm">
                          {c.name}
                        </td>
                        <td className="px-6 py-4 text-right text-white text-sm font-medium">
                          {c.cost}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-white/10 font-semibold border-t-2 border-white/40">
                      <td className="px-6 py-4 text-white text-sm">
                        Total (One Attachment)
                      </td>
                      <td className="px-6 py-4 text-right text-white text-sm">
                        $2.74
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-xs text-brand-dark/70 mt-4 max-w-lg leading-relaxed">
                These are preliminary estimates. Actual costs may change based on sourcing, manufacturing,
                assembly, and production volume. The estimated cost of $2.74 per attachment is based on our
                current bill of materials.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="glass-card info-card p-8 md:p-12">
              <div className="flex items-center gap-3 mb-2">
                <Tag className="w-6 h-6 text-brand-primary" />
                <span className="text-xs font-semibold text-brand-dark/70 uppercase tracking-wider">
                  Full-Set Retail Price
                </span>
              </div>
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-5xl lg:text-6xl font-sans font-extrabold tracking-tight text-brand-dark">
                  $19.99
                </span>
                <span className="text-sm font-medium text-brand-dark/60">
                  / full set (2 attachments)
                </span>
              </div>
              <p className="text-brand-dark/70 text-sm leading-relaxed mb-8">
                Target retail price for a complete two-attachment set covering both driver and passenger
                wiper arms, ready to snap on in under a minute.
              </p>

              <div className="space-y-4">
                <div className="text-xs font-semibold text-brand-dark/60 uppercase tracking-wider">
                  What&rsquo;s Included
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-brand-dark/70 flex items-center">
                    <CheckCircle2 className="w-4 h-4 mr-2 text-brand-primary shrink-0" /> 2&times; Rapid Frost Attachments
                  </span>
                  <span className="text-sm font-medium text-brand-dark">Driver &amp; Passenger</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-brand-dark/70 flex items-center">
                    <Package className="w-4 h-4 mr-2 text-brand-primary shrink-0" /> Recycled Cardboard Packaging
                  </span>
                  <span className="text-sm font-medium text-brand-dark">Included</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-brand-dark/70 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-brand-primary shrink-0" /> Tool-Free Snap-On Clip
                  </span>
                  <span className="text-sm font-medium text-brand-primary">Universal Fit</span>
                </div>

                <div className="pt-4 border-t border-gray-200 space-y-3">
                  <div className="text-xs font-semibold text-brand-dark/60 uppercase tracking-wider">
                    Design &amp; Durability
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-brand-dark/70 flex items-center">
                      <Shield className="w-4 h-4 mr-2 text-brand-primary shrink-0" /> Cold-Weather TPU &amp; 304 Steel
                    </span>
                    <span className="text-sm font-medium text-brand-dark">-30&deg;C to +60&deg;C</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-brand-dark/70 flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-brand-primary shrink-0" /> Tool-Free Installation
                    </span>
                    <span className="text-sm font-medium text-brand-dark">Under 60 Seconds</span>
                  </div>
                </div>

                <p className="pt-4 border-t border-gray-200 text-xs text-brand-dark/60 leading-relaxed">
                  Target pre-launch pricing for a full set. Final retail pricing is subject to
                  production scaling and fulfillment costs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
