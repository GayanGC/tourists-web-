import { Percent, ShieldCheck, Languages, Banknote, Users, Wind, Briefcase, Zap } from 'lucide-react';
import { VEHICLES, EXCHANGE_RATE } from '../utils/pricing';

const ADVANTAGES = [
  {
    icon: <Percent className="w-6 h-6 text-amber-500" />,
    title: "0% Commission",
    desc: "No travel agencies or middlemen. Deal directly with the driver for the absolute lowest pricing."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
    title: "10+ Years Safe Driving",
    desc: "Unblemished safety record touring across Sri Lanka's winding mountain ranges and highways."
  },
  {
    icon: <Languages className="w-6 h-6 text-emerald-500" />,
    title: "Fluent English Speaker",
    desc: "Clear communication throughout. Your driver serves as a friendly driver-guide for local tips."
  },
  {
    icon: <Banknote className="w-6 h-6 text-amber-500" />,
    title: "0% Upfront Deposit",
    desc: "No pre-payment required. Pay in cash (USD or LKR) or via card at the end of your trip."
  }
];

const VAN_SPECS = [
  { icon: <Users className="w-5 h-5 text-emerald-500 shrink-0" />, label: "Comfortable Seating", value: "Up to 10 passengers + bags" },
  { icon: <Wind className="w-5 h-5 text-emerald-500 shrink-0" />, label: "Dual Zone A/C", value: "Individual vents for all rows" },
  { icon: <Briefcase className="w-5 h-5 text-emerald-500 shrink-0" />, label: "Ample Luggage Capacity", value: "Fits up to 10 large suitcases" },
  { icon: <Zap className="w-5 h-5 text-emerald-500 shrink-0" />, label: "Modern Amenities", value: "USB charging ports, Wi-Fi" }
];

export default function TrustBadges() {
  return (
    <section id="fleet" className="py-16 sm:py-20 bg-slate-900 text-white border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[11px] font-semibold tracking-[0.2em] text-emerald-400 uppercase">
            Why Book Direct
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold font-display tracking-tight text-white mt-2 mb-4">
            Direct Bookings, Clear Pricing
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Book directly with an experienced Sri Lankan chauffeur-guide for personalized routes, flexible schedules, and transparent all-inclusive rates.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12 sm:mb-16">
          {ADVANTAGES.map((adv, idx) => (
            <div
              key={idx}
              className="p-5 sm:p-6 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-colors duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center mb-4">
                {adv.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-2">
                {adv.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {adv.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Fleet Details */}
        <div className="rounded-2xl bg-slate-950/70 border border-slate-800 p-5 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Fleet Image and Label */}
            <div className="lg:col-span-6 relative">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent z-10 rounded-xl"></div>
              <img
                src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80"
                alt="Toyota KDH Premium Van"
                className="w-full h-64 sm:h-80 object-cover rounded-xl border border-slate-800"
              />
              <div className="absolute bottom-5 left-5 right-5 z-20">
                <span className="inline-block px-2.5 py-0.5 bg-amber-500 text-slate-950 text-[10px] font-bold uppercase rounded tracking-wider">
                  Flagship Van
                </span>
                <h4 className="text-xl sm:text-2xl font-bold font-display text-white mt-1.5">
                  Toyota HiAce KDH High Roof
                </h4>
                <p className="text-slate-300 text-xs mt-0.5">Super Long Wheelbase • Dual-Zone A/C</p>
              </div>
            </div>

            {/* Fleet Specs */}
            <div className="lg:col-span-6">
              <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-[0.18em]">
                Fleet Spotlight
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mt-1.5 mb-3">
                Comfort Built for Island Roads
              </h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6">
                Our vehicles are cleaned and inspected before every journey, equipped for both coastal highways and winding hill-country roads.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {VAN_SPECS.map((spec, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <div className="p-2 bg-slate-900 rounded-lg border border-slate-800">
                      {spec.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-200">{spec.label}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">{spec.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-3.5 bg-emerald-950/30 border border-emerald-900/50 rounded-xl flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <p className="text-xs text-emerald-200">
                  Licensed for tourist transport with passenger insurance and highway passes included.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Fleet & Daily Tour Rates */}
        <div className="mt-12 sm:mt-16">
          <div className="text-center mb-8">
            <span className="text-[11px] font-semibold tracking-[0.2em] text-emerald-400 uppercase">
              Daily Tour Fleet
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mt-1.5">
              Transparent Per-Day Vehicle Rates
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VEHICLES.map((vehicle) => {
              const rateUSD = Math.round(vehicle.tourRateLKR / EXCHANGE_RATE);
              return (
                <div
                  key={vehicle.id}
                  className="relative p-5 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-colors duration-200 flex flex-col justify-between"
                >
                  {vehicle.id === 'kdh_hr' && (
                    <span className="absolute -top-2.5 right-4 px-2.5 py-0.5 bg-emerald-600 text-white text-[10px] font-bold uppercase rounded tracking-wider">
                      Most Popular
                    </span>
                  )}
                  <div>
                    <div className="text-2xl mb-2.5">{vehicle.emoji}</div>
                    <h4 className="text-base font-bold text-white leading-snug">{vehicle.name}</h4>
                    <p className="text-xs text-emerald-400 font-medium mt-0.5">{vehicle.type}</p>

                    <div className="mt-3.5 space-y-1.5 text-xs text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <span>{vehicle.pax}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        <span>{vehicle.luggage}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-slate-800">
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
                      Tour Rate
                    </span>
                    <div className="flex items-baseline justify-between mt-1">
                      <span className="text-lg font-bold font-display text-amber-400">
                        LKR {vehicle.tourRateLKR.toLocaleString()}
                        <span className="text-xs text-slate-400 font-sans font-normal"> / day</span>
                      </span>
                      <span className="text-xs text-emerald-400 font-semibold">~${rateUSD}/day</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
