import { ArrowRight } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import { services } from '../data/siteContent.js';

export default function Services() {
  return (
    <section id="services" className="bg-porcelain py-16 md:py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Services"
          title="Practical NDIS support for everyday independence"
          description="Choose the services that fit the participant's goals, plan, family context, and preferred routines."
          cta="Request a service discussion"
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className={`${service.className} group rounded-lg border border-mist bg-cloud p-6 shadow-card transition duration-300 hover:-translate-y-1 hover:border-aqua-500 hover:shadow-soft`}
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-harbour-50 text-harbour-700 transition duration-300 group-hover:bg-aqua-50 group-hover:text-aqua-700">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-extrabold leading-7 text-ink">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-graphite">{service.description}</p>
                <a href="#contact" className="premium-link focus-ring mt-5 rounded-md">
                  Learn More
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
