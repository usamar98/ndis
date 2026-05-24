import { ArrowRight } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import { journeySteps } from '../data/siteContent.js';

export default function Journey() {
  return (
    <section className="py-16 md:py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="NDIS journey"
          title="A simple path from enquiry to support"
          description="The first conversation should make the next step obvious, whether you are a participant, family member, or coordinator."
          align="center"
        />
        <div className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-8 right-8 top-9 hidden h-px bg-mist lg:block" />
          {journeySteps.map((step, index) => (
            <article key={step.title} className="relative rounded-lg border border-mist bg-cloud p-6 shadow-card">
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-ink text-xl font-extrabold text-cloud">
                {index + 1}
              </div>
              <h3 className="mt-6 text-xl font-extrabold leading-7 text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-graphite">{step.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <a
            href="#contact"
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-harbour-600 px-6 py-4 text-sm font-extrabold text-cloud shadow-card transition duration-300 hover:bg-harbour-700 active:translate-y-px"
          >
            Start your support enquiry
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
