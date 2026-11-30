import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Selected Work | Evamore Technologies',
  description:
    'Selected web engineering and high-conversion contractor builds by Evamore Technologies across the Greater Toronto Area.',
};

interface WorkItem {
  id: string;
  featured?: boolean;
  client: string;
  location: string;
  category: string;
  imageUrl: string;
  metrics: { value: string; label: string }[];
  summary: string;
  href: string;
  ctaLabel: string;
}

const WORK_PROJECTS: WorkItem[] = [
  {
    id: 'northline-roofing',
    featured: true,
    client: 'Northline Roofing & Sheet Metal',
    location: 'Mississauga & Peel Region, ON',
    category: 'Featured GTA Contractor Showcase',
    imageUrl:
      'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=1200&q=85',
    metrics: [
      { value: '<1.0s', label: 'Mobile Load (99/100)' },
      { value: '3-Step', label: 'CAD Roof Quote Estimator' },
      { value: '4.9 ★', label: 'Google Proof Integration' },
    ],
    summary:
      'Warm, high-conversion roofing system built for sub-second mobile speed, featuring an interactive 3-step CAD roof quote estimator and instant tap-to-call dispatch.',
    href: '/demo/northline-roofing',
    ctaLabel: 'Launch Flagship Demo',
  },
];

function InvertedCorner({
  fill = '#FFFFFF',
  className = '',
}: {
  fill?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-7 h-7 pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path d="M32 32V0C32 17.6731 17.6731 32 0 32H32Z" fill={fill} />
    </svg>
  );
}

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-[#F6F4EF] text-stone-900 font-sans">
      <header className="sticky top-0 z-30 bg-[#F6F4EF]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="bg-white/95 border border-stone-200/80 shadow-[0_8px_30px_rgba(28,25,23,0.04)] rounded-full px-5 sm:px-7 h-14 sm:h-16 flex items-center justify-between">
            <Link
              href="/"
              className="text-base sm:text-lg font-bold tracking-tight text-stone-900"
            >
              Evamore Technologies
            </Link>
            <nav className="flex items-center gap-5 sm:gap-7 text-sm font-semibold text-stone-600">
              <Link href="/work" className="text-stone-900">
                Work
              </Link>
              <Link
                href="/demo/northline-roofing"
                className="bg-stone-900 text-white px-4 py-2 rounded-full text-xs sm:text-sm hover:bg-stone-800 transition-colors"
              >
                Flagship Demo ↗
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="max-w-2xl mb-10">
          <span className="inline-flex items-center gap-2 bg-white border border-stone-200/80 text-stone-700 text-xs font-semibold px-3.5 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#2E8B22]" />
            Selected Work
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-stone-900 mt-3 leading-tight">
            Built for speed &amp; local conversion.
          </h1>
        </div>

        <div className="space-y-8">
          {WORK_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="bg-white rounded-[2.5rem] p-5 sm:p-8 lg:p-10 border border-stone-200/80 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              {/* C5C Cutout-Shaped Project Preview Picture */}
              <Link
                href={project.href}
                className="lg:col-span-6 group relative h-72 sm:h-96 w-full rounded-[2rem] overflow-hidden bg-stone-200 block"
              >
                <Image
                  src={project.imageUrl}
                  alt={project.client}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Top-Left Cutout Notch */}
                <div className="absolute top-0 left-0 z-10 bg-white pr-3.5 pb-3 rounded-br-[1.5rem]">
                  <InvertedCorner
                    fill="#FFFFFF"
                    className="absolute top-0 -right-7 rotate-180"
                  />
                  <InvertedCorner
                    fill="#FFFFFF"
                    className="absolute -bottom-7 left-0 rotate-180"
                  />
                  <span className="inline-block bg-[#F6F4EF] text-stone-900 text-xs font-semibold px-4 py-1.5 rounded-full">
                    {project.category}
                  </span>
                </div>

                {/* Bottom-Right Cutout Notch with Circular Arrow Button */}
                <div className="absolute bottom-0 right-0 z-10 bg-white pt-3 pl-3 rounded-tl-[1.75rem]">
                  <InvertedCorner
                    fill="#FFFFFF"
                    className="absolute -top-7 right-0"
                  />
                  <InvertedCorner
                    fill="#FFFFFF"
                    className="absolute bottom-0 -left-7"
                  />
                  <span className="w-12 h-12 rounded-full bg-[#2E8B22] text-white inline-flex items-center justify-center text-base font-bold shadow-xs group-hover:scale-105 transition-transform">
                    ↗
                  </span>
                </div>
              </Link>

              <div className="lg:col-span-6 space-y-6">
                <div>
                  <div className="mb-3">
                    <img
                      src="/logos/northline-roofing.png"
                      alt="Northline Roofing logo"
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B22]">
                    {project.location}
                  </p>
                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-900 mt-1">
                    {project.client}
                  </h2>
                  <p className="text-base text-stone-600 mt-3 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 bg-[#F6F4EF] p-3.5 rounded-3xl">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-white rounded-2xl p-3 text-center shadow-2xs"
                    >
                      <div className="text-lg sm:text-xl font-bold text-stone-900">
                        {metric.value}
                      </div>
                      <div className="text-xs text-stone-500 mt-0.5">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={project.href}
                    className="inline-flex items-center gap-2.5 pl-6 pr-3 py-2.5 rounded-full bg-[#2E8B22] text-white text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity"
                  >
                    <span>{project.ctaLabel}</span>
                    <span className="w-8 h-8 rounded-full bg-white text-stone-900 inline-flex items-center justify-center text-xs font-bold">
                      ↗
                    </span>
                  </Link>
                  <Link
                    href="/demo/trio-roofing"
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#F6F4EF] text-stone-800 text-sm font-semibold hover:bg-stone-200/80 transition-colors"
                  >
                    Speed Rebuild Preview →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
