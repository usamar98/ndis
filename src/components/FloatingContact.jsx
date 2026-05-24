import { MessageCircle, Phone } from 'lucide-react';
import { company } from '../data/siteContent.js';

export default function FloatingContact() {
  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      <a
        href="#contact"
        className="focus-ring inline-flex h-14 w-14 items-center justify-center rounded-full bg-aqua-600 text-cloud shadow-soft transition duration-300 hover:bg-aqua-700 active:translate-y-px"
        aria-label="WhatsApp contact mockup"
        title="WhatsApp contact mockup"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">WhatsApp mockup</span>
      </a>
      <a
        href={company.phoneHref}
        className="focus-ring inline-flex h-14 w-14 items-center justify-center rounded-full bg-ink text-cloud shadow-soft transition duration-300 hover:bg-harbour-700 active:translate-y-px"
        aria-label={`Call ${company.phone}`}
        title={`Call ${company.phone}`}
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">Call now</span>
      </a>
    </div>
  );
}
