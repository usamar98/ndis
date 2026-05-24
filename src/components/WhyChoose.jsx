import { ArrowRight } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import { whyChoose } from '../data/siteContent.js';

export default function WhyChoose() {
  return (
    <section className="bg-ink py-16 text-cloud md:py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHeader
            eyebrow="Why choose us"
            title="High-trust care without complicated handovers"
            description="A strong provider experience should feel organised, responsive, and human from the first call."
            cta="Book a free consultation"
            tone="dark"
          />
        </div>
        <div className="divide-y divide-cloud/15 rounded-lg border border-cloud/15 bg-cloud/10">
          {whyChoose.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="grid gap-4 p-5 transition duration-300 hover:bg-cloud/15 sm:grid-cols-[3rem_1fr_auto] sm:items-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-aqua-500/20 text-aqua-100">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-cloud">{item.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-cloud/70">{item.description}</p>
                </div>
                <ArrowRight className="hidden h-4 w-4 text-aqua-100 sm:block" aria-hidden="true" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
