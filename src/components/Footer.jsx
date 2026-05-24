import { company, navLinks } from '../data/siteContent.js';

export default function Footer() {
  return (
    <footer className="border-t border-mist bg-cloud py-10">
      <div className="section-shell grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-start">
        <div>
          <a href="#home" className="focus-ring inline-flex items-center gap-3 rounded-md">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-ink text-cloud">
              <span className="text-base font-extrabold">YN</span>
            </span>
            <span>
              <span className="block font-extrabold text-ink">{company.name}</span>
              <span className="block text-sm font-semibold text-soft">Australian NDIS support provider placeholder</span>
            </span>
          </a>
          <div className="mt-5 space-y-2 text-sm font-semibold leading-7 text-graphite">
            <p>Phone placeholder: {company.phone}</p>
            <p>Email placeholder: {company.email}</p>
            <p>{company.serviceAreas}</p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-sm font-extrabold text-ink">Links</p>
            <div className="mt-4 grid gap-3">
              {[...navLinks, { label: 'Privacy Policy', href: '#home' }].map((link) => (
                <a key={link.label} className="focus-ring w-fit rounded-md text-sm font-bold text-graphite hover:text-aqua-700" href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-extrabold text-ink">Compliance note</p>
            <p className="mt-4 text-sm font-semibold leading-7 text-graphite">
              Registered NDIS Provider badge placeholder. Replace all placeholder details with your verified business information before publishing.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
