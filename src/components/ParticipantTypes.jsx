import SectionHeader from './SectionHeader.jsx';
import { participantTypes } from '../data/siteContent.js';

export default function ParticipantTypes() {
  return (
    <section className="bg-porcelain py-16 md:py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Who we support"
          title="Built for the people around every participant"
          description="The page speaks clearly to participants, families, carers, support coordinators, and plan managers."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {participantTypes.map((type) => {
            const Icon = type.icon;
            return (
              <article key={type.title} className="rounded-lg border border-mist bg-cloud p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-harbour-500">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-aqua-50 text-aqua-700">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-extrabold leading-7 text-ink">{type.title}</h3>
                <p className="mt-3 text-sm leading-7 text-graphite">{type.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
