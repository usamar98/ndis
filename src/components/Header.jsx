import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { company, navLinks } from '../data/siteContent.js';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-mist/80 bg-cloud/95 backdrop-blur">
      <nav className="section-shell flex min-h-20 items-center justify-between gap-4">
        <a href="#home" className="focus-ring flex items-center gap-3 rounded-md" aria-label={`${company.name} home`}>
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-ink text-cloud shadow-card">
            <span className="text-base font-extrabold">YN</span>
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-extrabold leading-5 text-ink sm:text-base">{company.name}</span>
            <span className="block text-xs font-semibold text-soft">NDIS support provider placeholder</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring rounded-md text-sm font-bold text-graphite transition duration-300 hover:text-aqua-700"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={company.phoneHref}
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-mist bg-cloud px-4 py-3 text-sm font-bold text-ink transition duration-300 hover:border-aqua-500 hover:bg-aqua-50 active:translate-y-px"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {company.phone}
          </a>
          <a
            href="#contact"
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-cloud shadow-soft transition duration-300 hover:bg-harbour-700 active:translate-y-px"
          >
            Book Consultation
          </a>
        </div>

        <button
          type="button"
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border border-mist bg-cloud text-ink lg:hidden"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-mist bg-cloud lg:hidden">
          <div className="section-shell grid gap-2 py-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="focus-ring rounded-md px-2 py-3 text-base font-bold text-ink"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="focus-ring mt-2 inline-flex items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-bold text-cloud"
              onClick={() => setMenuOpen(false)}
            >
              Book Consultation
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
