import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { PROSPECTS, getProspect } from '@/data/prospects';
import RoofQuoteEstimator from '@/components/RoofQuoteEstimator';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const instant = false;

const DEFAULT_HERO_IMAGE =
  'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=1400&q=85';

const DEFAULT_SECONDARY_IMAGE =
  'https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&w=900&q=80';

const GOOGLE_LOGO_URL =
  'https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24px.svg';

const GOOGLE_G_ICON_URL =
  'https://www.gstatic.com/images/branding/product/2x/googleg_48dp.png';

export async function generateStaticParams() {
  return Object.keys(PROSPECTS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const prospect = getProspect(slug);

  if (!prospect) {
    return { title: 'Demo Not Found' };
  }

  return {
    title: `${prospect.businessName} | ${prospect.city} Roofing & Repairs`,
    description: prospect.subheadline,
    robots: prospect.isFlagship ? 'index, follow' : 'noindex, nofollow',
  };
}

/**
 * SVG Inverted Rounded Corner (Smooth Concave Scoop)
 * Connects a cutout dock seamlessly into a rounded photo container
 * so the picture itself has the signature C5C organic cutout shape.
 */
function InvertedCorner({
  fill = '#F6F4EF',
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
      className={`w-7 h-7 sm:w-8 sm:h-8 pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path d="M32 32V0C32 17.6731 17.6731 32 0 32H32Z" fill={fill} />
    </svg>
  );
}

export default function ProspectDemoPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F6F4EF] text-stone-900 font-sans" />
      }
    >
      <ProspectDemoContent params={params} />
    </Suspense>
  );
}

async function ProspectDemoContent({ params }: PageProps) {
  const { slug } = await params;
  const prospect = getProspect(slug);

  if (!prospect) {
    notFound();
  }

  const hasSpeedComparison =
    prospect.currentLcp !== undefined &&
    prospect.currentSpeedScore !== undefined;

  const heroImage = prospect.heroImage ?? DEFAULT_HERO_IMAGE;
  const secondaryImage = prospect.secondaryImage ?? DEFAULT_SECONDARY_IMAGE;
  const stats = prospect.stats ?? [
    { value: '10-Yr', label: 'Roof Warranty' },
    { value: 'Same-Day', label: 'Leak Dispatch' },
    { value: '100%', label: 'WSIB Insured' },
  ];

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-stone-900 font-sans selection:bg-stone-900 selection:text-white">
      {/* Slim Evamore Preview Bar */}
      <div className="bg-stone-900 text-stone-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>
              Concept preview prepared for{' '}
              <strong className="text-white font-semibold">
                {prospect.businessName}
              </strong>
            </span>
            {hasSpeedComparison && (
              <span className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-0.5 rounded-full text-[11px] text-stone-200">
                <span>
                  Current mobile:{' '}
                  <strong className="text-rose-300">
                    {prospect.currentLcp} ({prospect.currentSpeedScore}/100)
                  </strong>
                </span>
                <span>→</span>
                <span>
                  New build:{' '}
                  <strong className="text-emerald-300">&lt;1.0s (99/100)</strong>
                </span>
              </span>
            )}
          </div>
          <a
            href="https://evamoretechnologies.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-stone-300 hover:text-white font-medium transition-colors self-start sm:self-auto shrink-0"
          >
            Built by Evamore Technologies ↗
          </a>
        </div>
      </div>

      {/* Floating C5C Pill Header */}
      <header className="sticky top-0 z-30 bg-[#F6F4EF]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="bg-white/95 border border-stone-200/70 shadow-[0_8px_30px_rgba(28,25,23,0.04)] rounded-full px-4 sm:px-7 h-14 sm:h-16 flex items-center justify-between gap-4">
            <a
              href="#"
              className="flex items-center gap-3 text-base sm:text-lg font-bold tracking-tight text-stone-900 truncate"
            >
              {prospect.logoUrl ? (
                <span
                  className={
                    prospect.logoDarkBg
                      ? 'inline-flex items-center justify-center bg-stone-950 px-3.5 py-1.5 rounded-full shrink-0'
                      : 'inline-flex items-center justify-center shrink-0'
                  }
                >
                  <img
                    src={prospect.logoUrl}
                    alt={prospect.businessName}
                    className={`h-8 sm:h-10 w-auto max-w-[170px] sm:max-w-[210px] object-contain ${
                      prospect.logoRounded ? 'rounded-full' : ''
                    }`}
                  />
                </span>
              ) : (
                <span
                  style={{ backgroundColor: prospect.accentHex }}
                  className="w-3.5 h-3.5 rounded-full shrink-0"
                />
              )}
              <span
                className={
                  prospect.logoUrl
                    ? 'hidden sm:inline truncate text-sm lg:text-base font-bold text-stone-900'
                    : 'truncate'
                }
              >
                {prospect.businessName}
              </span>
            </a>

            <div className="flex items-center gap-4 sm:gap-7 shrink-0">
              <nav
                aria-label="Primary"
                className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
              >
                <a
                  href="#services"
                  className="hover:text-stone-950 transition-colors"
                >
                  Services
                </a>
                <a
                  href="#projects"
                  className="hover:text-stone-950 transition-colors"
                >
                  Our Roofs
                </a>
                <a
                  href="#areas"
                  className="hover:text-stone-950 transition-colors"
                >
                  Service Areas
                </a>
              </nav>

              <a
                href={`tel:${prospect.phoneHref}`}
                style={{ backgroundColor: prospect.accentHex }}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-opacity"
              >
                <span>Call {prospect.phoneDisplay}</span>
                <span className="w-5 h-5 rounded-full bg-white/20 inline-flex items-center justify-center text-[11px]">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* C5C Signature Shaped-Picture Hero + Interactive Roof Quote Estimator */}
        <section className="pt-2 pb-12 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {/* Top Row: Headline Left + Brief Proof / Action Right (C5C Split Header) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2 bg-white border border-stone-200/80 px-4 py-1.5 rounded-full shadow-2xs">
                  <span
                    style={{ backgroundColor: prospect.accentHex }}
                    className="w-2 h-2 rounded-full"
                  />
                  <span className="text-xs font-semibold text-stone-700">
                    {prospect.city} Roofing &amp; Exterior Specialists
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-bold tracking-tight text-stone-900 leading-[1.06]">
                  {prospect.headline}
                </h1>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col justify-between gap-4">
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  {prospect.subheadline}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`tel:${prospect.phoneHref}`}
                    style={{ backgroundColor: prospect.accentHex }}
                    className="inline-flex items-center gap-2.5 pl-6 pr-3 py-2.5 rounded-full text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-opacity"
                  >
                    <span>Call {prospect.phoneDisplay}</span>
                    <span className="w-8 h-8 rounded-full bg-white text-stone-900 inline-flex items-center justify-center text-sm font-bold">
                      ↗
                    </span>
                  </a>
                  <a
                    href="#estimate"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-stone-800 bg-white border border-stone-200/80 hover:bg-stone-50 transition-colors"
                  >
                    <span>30-Sec Price Calculator</span>
                    <span>↓</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Row: C5C Cutout-Shaped Hero Picture (Left 7 Cols) + Estimator Card (Right 5 Cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* C5C Shaped Picture Container with Inverted Rounded Cutout Notches */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                <div className="relative h-[380px] sm:h-[470px] w-full rounded-[2.25rem] overflow-hidden bg-stone-300 shadow-sm">
                  <Image
                    src={heroImage}
                    alt={`Roofers working on a residential roof in ${prospect.city}`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/45 via-transparent to-stone-950/10" />

                  {/* TOP-LEFT C5C CUTOUT NOTCH: Real Google Rating Badge Docked into Picture Shape */}
                  <div className="absolute top-0 left-0 z-10 bg-[#F6F4EF] pr-4 pb-3.5 rounded-br-[1.75rem]">
                    {/* Top-right concave curve connecting notch to top edge of picture */}
                    <InvertedCorner
                      fill="#F6F4EF"
                      className="absolute top-0 -right-7 sm:-right-8 rotate-180"
                    />
                    {/* Bottom-left concave curve connecting notch to left edge of picture */}
                    <InvertedCorner
                      fill="#F6F4EF"
                      className="absolute -bottom-7 sm:-bottom-8 left-0 rotate-180"
                    />

                    <div className="inline-flex items-center gap-2.5 bg-white border border-stone-200/80 shadow-xs rounded-full px-4 py-2">
                      <img
                        src={GOOGLE_G_ICON_URL}
                        alt="Google"
                        width={18}
                        height={18}
                        className="w-4.5 h-4.5 object-contain"
                      />
                      <span className="font-bold text-sm text-stone-900">
                        {prospect.rating}
                      </span>
                      <span
                        className="text-amber-500 text-sm tracking-tight"
                        aria-hidden="true"
                      >
                        ★★★★★
                      </span>
                      <span className="text-xs font-medium text-stone-500">
                        ({prospect.reviewCount} reviews)
                      </span>
                    </div>
                  </div>

                  {/* BOTTOM-RIGHT C5C CUTOUT NOTCH: Stats & Circular Action Dock Cut Into Picture */}
                  <div className="absolute bottom-0 right-0 z-10 bg-[#F6F4EF] pt-3.5 pl-4 rounded-tl-[2rem]">
                    {/* Top-right concave scoop */}
                    <InvertedCorner
                      fill="#F6F4EF"
                      className="absolute -top-7 sm:-top-8 right-0"
                    />
                    {/* Bottom-left concave scoop */}
                    <InvertedCorner
                      fill="#F6F4EF"
                      className="absolute bottom-0 -left-7 sm:-left-8"
                    />

                    <div className="flex items-center gap-2 sm:gap-3 bg-white border border-stone-200/80 rounded-full pl-4 pr-2 py-2 shadow-xs">
                      <div className="flex items-center gap-2.5">
                        <div className="relative w-9 h-9 rounded-full overflow-hidden border border-stone-200 shrink-0 hidden sm:block">
                          <Image
                            src={secondaryImage}
                            alt="On-roof crew"
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-stone-900 leading-tight">
                            {prospect.warrantyNote}
                          </div>
                          <div className="text-[11px] text-stone-500">
                            Active {prospect.city} Roofing Crew
                          </div>
                        </div>
                      </div>
                      <a
                        href={`tel:${prospect.phoneHref}`}
                        style={{ backgroundColor: prospect.accentHex }}
                        aria-label={`Call ${prospect.businessName}`}
                        className="w-10 h-10 rounded-full text-white inline-flex items-center justify-center font-bold text-sm shadow-xs hover:opacity-90 transition-opacity shrink-0"
                      >
                        ↗
                      </a>
                    </div>
                  </div>
                </div>

                {/* C5C Rounded Pill KPI Bar Beneath Shaped Hero Picture */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  {stats.map((stat, idx) => (
                    <div
                      key={stat.label}
                      className="bg-white border border-stone-200/70 rounded-[1.75rem] p-4 sm:px-5 sm:py-4 flex items-center justify-between shadow-2xs"
                    >
                      <div>
                        <div className="text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
                          {stat.value}
                        </div>
                        <div className="text-xs font-medium text-stone-500 mt-0.5">
                          {stat.label}
                        </div>
                      </div>
                      <span
                        style={
                          idx === 0
                            ? {
                                backgroundColor: `${prospect.accentHex}18`,
                                color: prospect.accentHex,
                              }
                            : undefined
                        }
                        className={`w-8 h-8 rounded-full hidden sm:inline-flex items-center justify-center text-xs font-bold ${
                          idx === 0
                            ? ''
                            : 'bg-[#F6F4EF] text-stone-600'
                        }`}
                      >
                        ✓
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 5 Cols: Soft Rounded 3-Step Roof Quote Estimator */}
              <div id="estimate" className="lg:col-span-5 scroll-mt-24">
                <RoofQuoteEstimator
                  businessName={prospect.businessName}
                  city={prospect.city}
                  accentHex={prospect.accentHex}
                  currency={prospect.currency}
                  postalPlaceholder={prospect.postalPlaceholder}
                />
              </div>
            </div>
          </div>
        </section>

        {/* C5C Services Section (#services) — Cutout-Shaped Roof Pictures with Docked Circular Arrow Buttons */}
        <section id="services" className="py-12 sm:py-16 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#ECE8DF] rounded-[2.5rem] p-6 sm:p-10 lg:p-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
                <div>
                  <span className="inline-flex items-center gap-2 bg-white text-stone-800 text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-2xs">
                    <span
                      style={{ backgroundColor: prospect.accentHex }}
                      className="w-2 h-2 rounded-full"
                    />
                    Our Roofing Services
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-900 mt-2.5">
                    Built for {prospect.city} Roofs.
                  </h2>
                </div>
                <a
                  href="#estimate"
                  className="inline-flex items-center gap-2 bg-white text-stone-900 text-xs sm:text-sm font-semibold pl-5 pr-2.5 py-2 rounded-full shadow-xs hover:bg-stone-50 transition-colors self-start sm:self-auto"
                >
                  <span>Compare Roof Prices</span>
                  <span
                    style={{ backgroundColor: prospect.accentHex }}
                    className="w-7 h-7 rounded-full text-white inline-flex items-center justify-center text-xs"
                  >
                    ↗
                  </span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {prospect.services.map((service) => {
                  const img =
                    service.imageUrl ??
                    'https://images.unsplash.com/photo-1643225523483-e2c434191bba?auto=format&fit=crop&w=900&q=80';
                  return (
                    <article
                      key={service.title}
                      className="group bg-white rounded-[2rem] p-3.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        {/* Shaped Service Picture with Bottom-Right Inverted Cutout Notch */}
                        <div className="relative h-48 w-full rounded-[1.5rem] overflow-hidden bg-stone-200">
                          <Image
                            src={img}
                            alt={service.title}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          {service.tag && (
                            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-stone-900 text-xs font-semibold px-3 py-1 rounded-full shadow-xs">
                              {service.tag}
                            </div>
                          )}

                          {/* C5C Bottom-Right Cutout Notch with Circular Arrow Button */}
                          <div className="absolute bottom-0 right-0 z-10 bg-white pt-2.5 pl-2.5 rounded-tl-[1.5rem]">
                            <InvertedCorner
                              fill="#FFFFFF"
                              className="absolute -top-6 right-0 !w-6 !h-6"
                            />
                            <InvertedCorner
                              fill="#FFFFFF"
                              className="absolute bottom-0 -left-6 !w-6 !h-6"
                            />
                            <a
                              href="#estimate"
                              style={{ backgroundColor: prospect.accentHex }}
                              aria-label={`Estimate ${service.title}`}
                              className="w-10 h-10 rounded-full text-white inline-flex items-center justify-center text-sm font-bold shadow-xs group-hover:scale-105 transition-transform"
                            >
                              ↗
                            </a>
                          </div>
                        </div>

                        <div className="px-2 pt-4 pb-2 space-y-1">
                          <h3 className="text-lg font-bold tracking-tight text-stone-900">
                            {service.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* C5C Recent Roof Installations (#projects) — Cutout-Shaped Project Photos */}
        {prospect.projects && prospect.projects.length > 0 && (
          <section id="projects" className="py-10 sm:py-16 scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
                <div>
                  <span className="inline-flex items-center gap-2 bg-white border border-stone-200/80 text-stone-800 text-xs font-semibold px-3.5 py-1.5 rounded-full">
                    <span
                      style={{ backgroundColor: prospect.accentHex }}
                      className="w-2 h-2 rounded-full"
                    />
                    Completed Roof Portfolio
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-900 mt-2.5">
                    Our Crews on {prospect.city} Roofs.
                  </h2>
                </div>

                {/* Official Google Full Logo Pill */}
                <div className="inline-flex items-center gap-3 bg-white border border-stone-200/90 shadow-xs px-5 py-2.5 rounded-full self-start sm:self-auto">
                  <img
                    src={GOOGLE_LOGO_URL}
                    alt="Google"
                    width={64}
                    height={21}
                    className="h-5 w-auto object-contain"
                  />
                  <span className="text-xs font-bold text-stone-900">
                    {prospect.rating} ★ ({prospect.reviewCount} Verified)
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {prospect.projects.map((proj) => (
                  <div
                    key={proj.title}
                    className="group bg-white rounded-[2.25rem] p-4 border border-stone-200/70 shadow-xs hover:shadow-md transition-all"
                  >
                    {/* Shaped Project Photo with Top-Left Area Cutout & Bottom-Right Action Cutout */}
                    <div className="relative h-64 w-full rounded-[1.75rem] overflow-hidden bg-stone-200">
                      <Image
                        src={proj.imageUrl}
                        alt={proj.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Top-Left Cutout Badge */}
                      <div className="absolute top-0 left-0 z-10 bg-white pr-3 pb-2.5 rounded-br-[1.25rem]">
                        <InvertedCorner
                          fill="#FFFFFF"
                          className="absolute top-0 -right-5 !w-5 !h-5 rotate-180"
                        />
                        <InvertedCorner
                          fill="#FFFFFF"
                          className="absolute -bottom-5 left-0 !w-5 !h-5 rotate-180"
                        />
                        <span className="inline-block bg-[#F6F4EF] text-stone-800 text-xs font-semibold px-3.5 py-1 rounded-full">
                          {proj.area}
                        </span>
                      </div>

                      {/* Bottom-Right Cutout Circular Button */}
                      <div className="absolute bottom-0 right-0 z-10 bg-white pt-2.5 pl-2.5 rounded-tl-[1.5rem]">
                        <InvertedCorner
                          fill="#FFFFFF"
                          className="absolute -top-6 right-0 !w-6 !h-6"
                        />
                        <InvertedCorner
                          fill="#FFFFFF"
                          className="absolute bottom-0 -left-6 !w-6 !h-6"
                        />
                        <a
                          href="#estimate"
                          style={{ backgroundColor: prospect.accentHex }}
                          aria-label={`Get quote similar to ${proj.title}`}
                          className="w-10 h-10 rounded-full text-white inline-flex items-center justify-center text-sm font-bold shadow-xs"
                        >
                          ↗
                        </a>
                      </div>
                    </div>

                    <div className="pt-4 px-2 pb-1">
                      <h3 className="text-lg font-bold tracking-tight text-stone-900">
                        {proj.title}
                      </h3>
                      <p className="text-xs font-medium text-stone-500 mt-1">
                        {proj.system}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Service Areas Strip (#areas) */}
        <section id="areas" className="py-10 sm:py-14 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border border-stone-200/80 rounded-[2.25rem] p-6 sm:p-10 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="space-y-3">
                <span
                  style={{ color: prospect.accentHex }}
                  className="text-xs font-semibold uppercase tracking-wider"
                >
                  Active {prospect.regionLabel ?? 'GTA'} Service Coverage
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {prospect.serviceAreas.map((area) => (
                    <span
                      key={area}
                      className="bg-[#F6F4EF] text-stone-800 text-sm sm:text-base font-semibold px-4 py-2 rounded-full"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={`tel:${prospect.phoneHref}`}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-full text-sm font-semibold text-stone-800 bg-[#F6F4EF] hover:bg-stone-200/70 transition-colors"
                >
                  Call {prospect.phoneDisplay}
                </a>
                <a
                  href="#estimate"
                  style={{ backgroundColor: prospect.accentHex }}
                  className="inline-flex items-center gap-2 pl-6 pr-3 py-2.5 rounded-full text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-opacity"
                >
                  <span>Get {prospect.city} Roof Price</span>
                  <span className="w-8 h-8 rounded-full bg-white text-stone-900 inline-flex items-center justify-center text-xs font-bold">
                    ↑
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Welcoming Footer */}
      <footer className="text-stone-500 text-xs sm:text-sm pb-10 pt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            {prospect.logoUrl && (
              <span
                className={
                  prospect.logoDarkBg
                    ? 'inline-flex items-center justify-center bg-stone-950 px-3 py-1 rounded-full shrink-0'
                    : 'inline-flex items-center justify-center shrink-0'
                }
              >
                <img
                  src={prospect.logoUrl}
                  alt={prospect.businessName}
                  className={`h-7 w-auto max-w-[140px] object-contain ${
                    prospect.logoRounded ? 'rounded-full' : ''
                  }`}
                />
              </span>
            )}
            <p>© 2026 {prospect.businessName}. All rights reserved.</p>
          </div>
          <p>
            High-speed contractor site by{' '}
            <a
              href="https://evamoretechnologies.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-800 font-semibold hover:text-stone-950 transition-colors"
            >
              Evamore Technologies
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
