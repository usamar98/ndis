import { ArrowRight } from 'lucide-react';

export default function SectionHeader({
  eyebrow,
  title,
  description,
  cta,
  href = '#contact',
  align = 'left',
  tone = 'light',
}) {
  const centered = align === 'center';
  const isDark = tone === 'dark';
  const eyebrowClass = isDark
    ? 'border-cloud/15 bg-cloud/10 text-aqua-100'
    : 'border-aqua-100 bg-aqua-50 text-aqua-700';
  const titleClass = isDark ? 'text-cloud' : 'text-ink';
  const descriptionClass = isDark ? 'text-cloud/80' : 'text-graphite';
  const ctaClass = isDark ? 'text-aqua-100 hover:text-cloud' : 'text-harbour-700 hover:text-aqua-700';

  return (
    <div
      className={`mb-10 flex flex-col gap-5 md:mb-14 ${
        centered ? 'items-center text-center' : 'items-start text-left'
      }`}
    >
      {eyebrow && (
        <p className={`rounded-full border px-4 py-2 text-xs font-bold ${eyebrowClass}`}>
          {eyebrow}
        </p>
      )}
      <div className={centered ? 'max-w-3xl' : 'max-w-2xl'}>
        <h2 className={`text-3xl font-extrabold leading-tight md:text-5xl ${titleClass}`}>{title}</h2>
        {description && (
          <p className={`mt-4 max-w-3xl text-base leading-8 md:text-lg ${descriptionClass}`}>{description}</p>
        )}
      </div>
      {cta && (
        <a className={`focus-ring inline-flex items-center gap-2 rounded-md text-sm font-bold transition duration-300 ${ctaClass}`} href={href}>
          {cta}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
