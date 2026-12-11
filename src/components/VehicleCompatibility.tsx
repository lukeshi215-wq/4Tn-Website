import { useState } from 'react';
import { CheckCircle2, AlertCircle, Car, Check } from 'lucide-react';

interface WiperType {
  id: string;
  name: string;
  status: 'supported' | 'in_development';
  statusText: string;
  coverage: string;
  description: string;
  vehicles: string[];
}

const wiperTypes: WiperType[] = [
  {
    id: 'j-hook',
    name: 'Standard J-Hook (9x3 / 9x4 mm)',
    status: 'supported',
    statusText: 'Wave 1 Launch — Supported',
    coverage: '~85% of vehicles on the road',
    description:
      'The most widespread automotive wiper arm standard worldwide. Our tool-free snap-bracket locks directly into the curve of the hook.',
    vehicles: ['Toyota', 'Honda', 'Subaru', 'Ford (most cars/SUVs)', 'Nissan', 'Hyundai', 'Kia', 'Mazda', 'Jeep', 'Chevrolet'],
  },
  {
    id: 'pinch-tab',
    name: 'Pinch Tab / Push Button',
    status: 'in_development',
    statusText: 'Wave 2 — Adaptor in Prototyping',
    coverage: '~8% of modern vehicles',
    description:
      'Common on European and select newer domestic crossovers. A specialized modular slide-adapter insert is currently being engineered.',
    vehicles: ['Audi', 'Volkswagen', 'Volvo', 'Ford (select trucks)', 'Porsche'],
  },
  {
    id: 'top-lock',
    name: 'Top Lock / Slim Bayonet',
    status: 'in_development',
    statusText: 'Wave 2 — Adaptor in Prototyping',
    coverage: '~5% of luxury & performance vehicles',
    description:
      'Found primarily on German luxury platforms. Snap-sleeve modular collar designed for narrow profile wiper blades.',
    vehicles: ['BMW', 'Mercedes-Benz', 'Mini'],
  },
  {
    id: 'side-pin',
    name: 'Side Pin (1/4" & 3/16")',
    status: 'in_development',
    statusText: 'Wave 2 — In Engineering Review',
    coverage: '~2% of domestic platforms',
    description:
      'Traditional domestic truck and utility platform standard. Lateral pin locking bracket under engineering review.',
    vehicles: ['Older GM Trucks', 'Ford F-Series (pre-2015)', 'Classic platforms'],
  },
];

const popularVehicles = [
  { make: 'Toyota (Camry, RAV4, Corolla, Highlander)', type: 'Standard J-Hook', status: 'supported' },
  { make: 'Honda (Civic, CR-V, Accord, Pilot)', type: 'Standard J-Hook', status: 'supported' },
  { make: 'Subaru (Outback, Forester, Crosstrek)', type: 'Standard J-Hook', status: 'supported' },
  { make: 'Ford (Escape, Explorer, Mustang, F-150)', type: 'Standard J-Hook / Pinch Tab', status: 'supported' },
  { make: 'Hyundai & Kia (Tucson, Sportage, Elantra)', type: 'Standard J-Hook', status: 'supported' },
  { make: 'Tesla (Model 3, Model Y)', type: 'Standard J-Hook Equivalent', status: 'supported' },
  { make: 'Audi & VW (A4, Q5, Golf, Tiguan)', type: 'Pinch Tab', status: 'wave2' },
  { make: 'BMW & Mercedes (3 Series, C-Class)', type: 'Top Lock', status: 'wave2' },
];

export default function VehicleCompatibility() {
  const [selectedType, setSelectedType] = useState<string>('j-hook');
  const [vehicleFilter, setVehicleFilter] = useState<string>('');

  const currentWiper = wiperTypes.find((w) => w.id === selectedType) || wiperTypes[0];

  const filteredVehicles = popularVehicles.filter((v) =>
    v.make.toLowerCase().includes(vehicleFilter.toLowerCase())
  );

  return (
    <section id="compatibility" className="section bg-brand-light">
      <div className="container">
        <div className="section-box">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="section-label">Fitment &amp; Compatibility</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark mb-6 text-balance tracking-tight">
              Engineered for Universal Vehicle Compatibility.
            </h2>
            <p className="text-brand-dark/85 text-lg leading-relaxed font-normal">
              Designed to snap onto your vehicle&rsquo;s existing wiper arms in under 60 seconds.
              No specialized tools, screws, or permanent modifications required.
            </p>
          </div>

          {/* Interactive Wiper Type Selector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-14">
            {/* Left selector column */}
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                Select Wiper Arm Connection
              </span>
              {wiperTypes.map((type) => {
                const isSelected = type.id === selectedType;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSelectedType(type.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all ${
                      isSelected
                        ? 'border-brand-primary bg-brand-light/60 shadow-sm ring-2 ring-brand-primary/20'
                        : 'border-slate-200/80 bg-white/70 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-brand-dark">{type.name}</span>
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          type.status === 'supported'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {type.status === 'supported' ? 'Wave 1' : 'Wave 2'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 font-mono">{type.coverage}</p>
                  </button>
                );
              })}
            </div>

            {/* Right details display card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-9 shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5 mb-6">
                  <div>
                    <span className="text-xs font-mono font-semibold text-slate-500 uppercase">Selected Mechanism</span>
                    <h3 className="text-xl font-bold text-brand-dark mt-0.5">{currentWiper.name}</h3>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold font-mono ${
                      currentWiper.status === 'supported'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-sky-100 text-sky-800'
                    }`}
                  >
                    {currentWiper.status === 'supported' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-sky-600" />
                    )}
                    {currentWiper.statusText}
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed mb-6 font-normal">
                  {currentWiper.description}
                </p>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 mb-6">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
                    Representative Compatible Makes &amp; Platforms
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentWiper.vehicles.map((v) => (
                      <span
                        key={v}
                        className="rounded-lg bg-white border border-slate-200/90 px-2.5 py-1 text-xs font-medium text-slate-700 shadow-2xs"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 3 Guarantees */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <Check className="w-4 h-4 text-brand-primary shrink-0" />
                    <span>Tool-free 60s install</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <Check className="w-4 h-4 text-brand-primary shrink-0" />
                    <span>Non-destructive snap</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-700">
                    <Check className="w-4 h-4 text-brand-primary shrink-0" />
                    <span>Reversible geometry</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Vehicle Search Filter */}
          <div className="rounded-2xl border border-brand-primary/15 bg-brand-light/50 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
              <div className="flex items-center gap-2.5">
                <Car className="w-5 h-5 text-brand-primary" />
                <h4 className="text-base font-bold text-brand-dark">
                  Popular Model Compatibility Quick-Check
                </h4>
              </div>
              <input
                type="text"
                placeholder="Search your car make (e.g. Toyota, Honda, Ford)..."
                value={vehicleFilter}
                onChange={(e) => setVehicleFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-brand-dark placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-primary/30 w-full sm:w-72"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {filteredVehicles.slice(0, 8).map((car) => (
                <div
                  key={car.make}
                  className="rounded-xl border border-slate-200/80 bg-white p-3.5 flex flex-col justify-between"
                >
                  <span className="text-xs font-bold text-brand-dark leading-snug mb-2">{car.make}</span>
                  <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-100">
                    <span className="font-mono text-slate-500">{car.type}</span>
                    <span
                      className={`font-semibold font-mono ${
                        car.status === 'supported' ? 'text-emerald-700' : 'text-sky-700'
                      }`}
                    >
                      {car.status === 'supported' ? '✓ Supported' : 'Wave 2'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
