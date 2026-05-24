import { ArrowRight, BarChart3, CheckCircle2, CircleGauge } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import { dashboardItems } from '../data/siteContent.js';

export default function CareDashboard() {
  return (
    <section className="py-16 md:py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeader
            eyebrow="Care Dashboard Concept"
            title="A polished care snapshot for modern provider confidence"
            description="Use this preview to show how your business could present support schedules, worker allocation, notes, service hours, and upcoming visits."
            cta="Discuss participant support"
          />
        </div>

        <div className="overflow-hidden rounded-lg border border-mist bg-cloud shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-mist bg-porcelain px-5 py-5">
            <div>
              <p className="text-lg font-extrabold text-ink">Participant care overview</p>
              <p className="text-sm font-semibold text-soft">Frontend mockup, easy to replace with your brand details</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-aqua-50 px-4 py-2 text-xs font-extrabold text-aqua-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Week confirmed
            </span>
          </div>

          <div className="grid lg:grid-cols-[1fr_14rem]">
            <div className="divide-y divide-mist">
              {dashboardItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="grid gap-3 px-5 py-5 sm:grid-cols-[2.75rem_1fr] sm:items-center">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-harbour-50 text-harbour-700">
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
            <div className="border-t border-mist bg-ink p-5 text-cloud lg:border-l lg:border-t-0">
              <div className="flex items-center gap-3">
                <CircleGauge className="h-5 w-5 text-aqua-100" aria-hidden="true" />
                <p className="text-sm font-extrabold">Monthly usage</p>
              </div>
              <div className="mt-6 space-y-5">
                {[
                  ['Daily living', '72%'],
                  ['Community access', '46%'],
                  ['Transport', '31%'],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div className="mb-2 flex items-center justify-between gap-3 text-xs font-bold text-cloud/75">
                      <span>{label}</span>
                      <span>{value}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-cloud/15">
                      <div className="h-full rounded-full bg-aqua-500" style={{ width: value }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 border-t border-cloud/15 pt-5">
                <div className="flex items-center gap-3 text-sm font-bold text-cloud/80">
                  <BarChart3 className="h-5 w-5 text-aqua-100" aria-hidden="true" />
                  Progress notes ready for review
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-mist bg-aqua-50 px-5 py-4">
            <a href="#contact" className="premium-link focus-ring rounded-md">
              Request Free Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
