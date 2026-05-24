import { ArrowRight, CheckCircle2 } from 'lucide-react';

const aboutPoints = [
  'Personalised support plans aligned to goals and daily routines',
  'Trained support workers with clear onboarding and communication',
  'Family, carer, and coordinator updates kept simple and respectful',
  'Flexible care that can adapt as participant needs change',
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="rounded-lg border border-mist bg-ink p-7 text-cloud shadow-soft md:p-10">
          <p className="text-sm font-bold text-aqua-100">About the provider</p>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
            Support that protects dignity while building confidence.
          </h2>
          <p className="mt-5 text-base leading-8 text-cloud/80">
            {`Replace this placeholder with your business story. ${'Your NDIS Provider'} helps NDIS participants live with more confidence, independence, and dignity through flexible support that respects each person's pace, culture, home, and goals.`}
          </p>
          <a
            href="#contact"
            className="focus-ring mt-8 inline-flex items-center gap-2 rounded-full bg-aqua-500 px-5 py-3 text-sm font-extrabold text-ink transition duration-300 hover:bg-aqua-100 active:translate-y-px"
          >
            Talk to our team
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-5">
          <div className="rounded-lg border border-mist bg-cloud p-6 shadow-card">
            <h3 className="text-2xl font-extrabold leading-8 text-ink">
              Designed around participants, families, and coordinators
            </h3>
            <p className="mt-4 text-base leading-8 text-graphite">
              The service model shown here puts intake clarity, worker matching, family communication, and
              flexible support planning at the centre of the participant experience.
            </p>
          </div>
          <div className="grid gap-3">
            {aboutPoints.map((point) => (
              <div key={point} className="flex items-start gap-3 rounded-lg border border-mist bg-cloud px-5 py-4 shadow-card">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-aqua-700" aria-hidden="true" />
                <p className="text-sm font-semibold leading-7 text-graphite">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
