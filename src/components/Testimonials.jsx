import { Quote } from 'lucide-react';
import SectionHeader from './SectionHeader.jsx';
import { testimonials } from '../data/siteContent.js';

export default function Testimonials() {
  return (
    <section className="bg-porcelain py-16 md:py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Testimonials"
          title="Generic feedback examples for a high-trust provider page"
          description="Replace these clearly generic examples with approved testimonials when your business has permission to publish them."
          align="center"
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.author} className="rounded-lg border border-mist bg-cloud p-6 shadow-card">
              <Quote className="h-7 w-7 text-aqua-700" aria-hidden="true" />
              <blockquote className="mt-5 text-base font-semibold leading-8 text-ink">
                &quot;{testimonial.quote}&quot;
              </blockquote>
              <figcaption className="mt-6 border-t border-mist pt-5">
                <p className="font-extrabold text-ink">{testimonial.author}</p>
                <p className="mt-1 text-sm font-semibold text-soft">{testimonial.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
