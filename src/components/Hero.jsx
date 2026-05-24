import { ArrowRight, CheckCircle2, ClipboardCheck, Phone } from 'lucide-react';
import { dashboardItems, trustBadges } from '../data/siteContent.js';

function HeroCarePanel() {
  return (
    <div className="relative mx-auto w-full max-w-xl animate-fadeUp lg:max-w-none">
      <div className="soft-grid overflow-hidden rounded-lg border border-mist bg-cloud shadow-soft">
        <div className="border-b border-mist bg-porcelain/80 px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-extrabold text-ink">Today&apos;s support snapshot</p>
              <p className="text-xs font-semibold text-soft">Personalised care plan preview</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-aqua-50 px-3 py-2 text-xs font-bold text-aqua-700">
              <span className="h-2 w-2 rounded-full bg-aqua-500 animate-pulseSoft" />
              Intake ready
            </span>
          </div>
        </div>

        <div className="grid gap-0 md:grid-cols-[1.15fr_0.85fr]">
          <div className="divide-y divide-mist bg-cloud/90">
            {dashboardItems.slice(0, 4).map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-start gap-4 px-5 py-5">
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-harbour-50 text-harbour-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-soft">{item.label}</p>
                    <p className="mt-1 text-sm font-extrabold leading-6 text-ink">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-mist bg-ink p-5 text-cloud md:border-l md:border-t-0">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-extrabold">Service hours used</p>
              <p className="text-sm font-extrabold text-aqua-100">18 / 32</p>
            </div>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-cloud/15">
              <div className="h-full w-[56%] rounded-full bg-aqua-500" />
            </div>
            <div className="mt-7 space-y-4">
              {['Upcoming visit confirmed', 'Family update requested', 'Progress note completed'].map((label) => (
                <div key={label} className="flex items-center gap-3 text-sm font-semibold text-cloud/80">
                  <CheckCircle2 className="h-4 w-4 text-aqua-100" aria-hidden="true" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-14 md:pb-24 md:pt-20">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <div className="animate-fadeUp">
          <p className="inline-flex items-center gap-2 rounded-full border border-aqua-100 bg-aqua-50 px-4 py-2 text-xs font-extrabold text-aqua-700">
            <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
            NDIS disability support provider website template
          </p>
          <h1 className="mt-7 max-w-4xl text-4xl font-extrabold leading-[1.05] text-ink md:text-6xl">
            Compassionate NDIS Support That Helps You Live More Independently
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-graphite md:text-xl">
            Support for daily living, community participation, SIL, respite, personal care, and support
            coordination, built around each participant&apos;s goals, routines, and confidence.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-extrabold text-cloud shadow-soft transition duration-300 hover:bg-harbour-700 active:translate-y-px"
            >
              Book a Free Consultation
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#services"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-full border border-mist bg-cloud px-6 py-4 text-sm font-extrabold text-ink transition duration-300 hover:border-aqua-500 hover:bg-aqua-50 active:translate-y-px"
            >
              View Our Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {trustBadges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.label}
                  className="flex items-center gap-3 rounded-lg border border-mist bg-cloud/80 px-4 py-3 shadow-card"
                  style={{ animationDelay: `${index * 90}ms` }}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-aqua-50 text-aqua-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-extrabold leading-5 text-ink">{badge.label}</span>
                </div>
              );
            })}
          </div>
        </div>
        <HeroCarePanel />
      </div>
    </section>
  );
}
