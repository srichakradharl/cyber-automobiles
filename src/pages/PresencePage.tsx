import React, { useMemo, useState } from 'react';
import {
  Building2,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  User,
  Warehouse,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { BranchCarousel } from '../components/BranchCarousel';
import { BRANCH_LOCATIONS, PRESENCE_STATES } from '../data/locations';
import { useEnquiry } from '../context/EnquiryContext';
import { FadeInView } from '../components/MotionPrimitives';
import { IconBadge } from '../components/IconBadge';

export const PresencePage: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string>('All States');
  const [copiedGst, setCopiedGst] = useState<string | null>(null);
  const [expandedMapId, setExpandedMapId] = useState<string | null>(null);
  const { openEnquiry } = useEnquiry();

  const filteredLocations = useMemo(() => {
    if (selectedState === 'All States') return BRANCH_LOCATIONS;
    return BRANCH_LOCATIONS.filter((loc) => loc.state === selectedState);
  }, [selectedState]);

  const handleCopyGst = async (gst: string, id: string) => {
    try {
      await navigator.clipboard.writeText(gst);
      setCopiedGst(id);
      setTimeout(() => setCopiedGst(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div>
      <PageHero
        eyebrow="Regional Network"
        title="Our Presence"
        subtitle="Strategically positioned across South India to serve you faster and better"
      />

      {/* Intro & South India Map Overview */}
      <section className="bg-white py-14 lg:py-16">
        <div className="container-corporate">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <FadeInView className="lg:col-span-5">
              <div className="card-corporate flex h-full flex-col justify-between bg-gradient-to-br from-navy-50/80 via-white to-white p-7 sm:p-8">
                <div>
                  <IconBadge icon={MapPin} variant="navy" size="lg" rounded="2xl" />
                  <h2 className="mt-5 font-heading text-2xl font-bold text-navy-deep">
                    Pan-South India Reach
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-body sm:text-base">
                    To support our extensive dealer network, we&apos;ve established multiple
                    distribution centers in key locations. With over 3,00,000 sq.ft of
                    modern warehouse space, we ensure timely deliveries and exceptional
                    service across the region.
                  </p>
                </div>

                {/* Quick Jump City Chips */}
                <div className="mt-6 border-t border-surface-border pt-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                    Quick Jump to Branch
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {BRANCH_LOCATIONS.map((loc) => (
                      <a
                        key={loc.id}
                        href={`#${loc.id}`}
                        onClick={() => setSelectedState('All States')}
                        className="rounded-md border border-surface-border bg-white px-2.5 py-1 text-xs font-semibold text-navy transition-colors hover:border-racing hover:bg-racing-light hover:text-racing"
                      >
                        {loc.city}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </FadeInView>

            <FadeInView delay={0.08} className="lg:col-span-7">
              <div className="card-corporate overflow-hidden p-2">
                <iframe
                  title="Cyber Automobiles locations across South India"
                  src="https://maps.google.com/maps?q=South+India&z=6&output=embed"
                  className="h-[340px] w-full rounded-xl border-0 sm:h-[380px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* State Filter + Branch Cards */}
      <section className="bg-surface-grey py-14 lg:py-20">
        <div className="container-corporate">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-navy-deep sm:text-3xl">
                Distribution Centers ({filteredLocations.length})
              </h2>
              <p className="mt-1 text-sm text-ink-body">
                Verified branch addresses, contacts, GST numbers, and facility photographs.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {PRESENCE_STATES.map((state) => {
                const active = selectedState === state;
                return (
                  <button
                    key={state}
                    type="button"
                    onClick={() => setSelectedState(state)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                      active
                        ? 'bg-navy text-white shadow-sm'
                        : 'bg-white text-ink-body hover:bg-navy-50 hover:text-navy'
                    }`}
                  >
                    {state}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative mt-10 space-y-8 lg:space-y-12">
            {/* Subtle desktop center connector line reinforcing the zig-zag rhythm */}
            <div
              className="pointer-events-none absolute bottom-12 left-1/2 top-12 hidden w-px -translate-x-1/2 bg-gradient-to-b from-navy/10 via-racing/35 to-navy/10 lg:block"
              aria-hidden="true"
            />

            {filteredLocations.map((loc, idx) => {
              const mapOpen = expandedMapId === loc.id;
              const isReversed = idx % 2 === 1;
              const orderNumber = String(idx + 1).padStart(2, '0');

              return (
                <FadeInView key={loc.id} y={20}>
                  <article
                    id={loc.id}
                    className={`card-corporate relative scroll-mt-28 overflow-hidden border-t-4 transition-shadow duration-300 hover:shadow-corporate-hover lg:border-t ${
                      isReversed
                        ? 'border-t-racing lg:border-r-4 lg:border-r-racing lg:border-t-surface-border'
                        : 'border-t-navy lg:border-l-4 lg:border-l-navy lg:border-t-surface-border'
                    }`}
                  >
                    <div className="grid grid-cols-1 items-center lg:grid-cols-12">
                      {/* Photo Gallery Side (alternates Left / Right on desktop) */}
                      <div
                        className={`p-4 sm:p-5 lg:col-span-6 lg:p-6 ${
                          isReversed ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        <BranchCarousel images={loc.images} city={loc.city} />
                      </div>

                      {/* Branch Details Side */}
                      <div
                        className={`flex flex-col justify-center px-5 pb-6 pt-1 sm:px-7 sm:pb-7 lg:col-span-6 lg:py-8 ${
                          isReversed
                            ? 'lg:order-1 lg:pl-9 lg:pr-6'
                            : 'lg:order-2 lg:pl-6 lg:pr-9'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-heading text-xs font-extrabold text-white shadow-sm ${
                                isReversed ? 'bg-racing' : 'bg-navy'
                              }`}
                            >
                              {orderNumber}
                            </span>
                            <div>
                              <span className="inline-flex items-center gap-1 rounded-full bg-racing-light px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-racing">
                                {loc.state}
                              </span>
                              <h3 className="mt-1 font-heading text-xl font-extrabold text-navy-deep sm:text-2xl">
                                {loc.city}
                              </h3>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleCopyGst(loc.gst, loc.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-surface-border bg-surface-grey px-2.5 py-1.5 text-xs font-medium text-ink-dark transition-colors hover:border-navy/30 hover:bg-navy-50"
                            title="Copy GSTIN"
                          >
                            <span>GST: {loc.gst}</span>
                            {copiedGst === loc.id ? (
                              <Check className="h-3.5 w-3.5 text-green-600" />
                            ) : (
                              <Copy className="h-3.5 w-3.5 text-ink-muted" />
                            )}
                          </button>
                        </div>

                        <div className="mt-5 space-y-3 text-sm text-ink-body">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-navy/10 bg-navy-50 text-navy">
                              <User className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                            </span>
                            <span className="font-semibold text-ink-dark">{loc.contact}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-surface-border bg-surface-grey text-navy">
                              <Building2 className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                            </span>
                            <span className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                              {loc.company}
                            </span>
                          </div>
                          <div className="flex items-start gap-3">
                            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-racing/15 bg-racing-light text-racing">
                              <MapPin className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                            </span>
                            <p className="leading-relaxed">{loc.address}</p>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-surface-border pt-5">
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                              loc.mapQuery
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary-navy px-4 py-2 text-xs"
                          >
                            Get Directions
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => setExpandedMapId(mapOpen ? null : loc.id)}
                            className="btn-outline-navy px-4 py-2 text-xs"
                          >
                            {mapOpen ? 'Hide Map' : 'Preview Map'}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openEnquiry({
                                category: 'Branch / Distribution Hub',
                                subject: `Branch Enquiry — ${loc.city}`,
                              })
                            }
                            className="ml-auto text-xs font-semibold text-racing hover:underline"
                          >
                            Enquire Branch
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Full-width expandable branch map */}
                    {mapOpen && (
                      <div className="border-t border-surface-border bg-surface-grey/60 p-4 sm:p-5">
                        <div className="overflow-hidden rounded-xl border border-surface-border bg-white">
                          <iframe
                            title={`Map for Cyber Automobiles ${loc.city}`}
                            src={`https://maps.google.com/maps?q=${encodeURIComponent(
                              loc.mapQuery
                            )}&z=14&output=embed`}
                            className="h-64 w-full border-0"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    )}
                  </article>
                </FadeInView>
              );
            })}
          </div>
        </div>
      </section>

      {/* Strategic Advantage Summary */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-corporate">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FadeInView>
              <div className="card-corporate h-full border-t-4 border-t-navy p-8">
                <IconBadge icon={MapPin} variant="orange" size="lg" rounded="2xl" />
                <h3 className="mt-4 font-heading text-xl font-bold text-navy-deep">
                  5 States, Complete Reach
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-body sm:text-base">
                  Serving Telangana, Andhra Pradesh, Karnataka, Tamil Nadu, and Kerala, we
                  ensure comprehensive coverage across South India.
                </p>
              </div>
            </FadeInView>
            <FadeInView delay={0.08}>
              <div className="card-corporate h-full border-t-4 border-t-racing p-8">
                <IconBadge icon={Warehouse} variant="navy" size="lg" rounded="2xl" />
                <h3 className="mt-4 font-heading text-xl font-bold text-navy-deep">
                  3+ Lakh Sq.Ft of Modern Warehousing
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-body sm:text-base">
                  Our strategically located, state-of-the-art warehouse facilities guarantee
                  efficient storage and timely distribution to support our dealer network.
                </p>
              </div>
            </FadeInView>
          </div>

          <FadeInView className="mt-8">
            <div className="rounded-2xl bg-navy-deep p-8 text-white sm:p-10">
              <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">
                Strategic Advantage
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-6 text-sm leading-relaxed text-white/80 sm:text-base md:grid-cols-2">
                <p>
                  With a presence in major cities across South India, we ensure products
                  reach our dealer network within 24 hours, making Cyber Automobiles the
                  preferred partner for timely deliveries.
                </p>
                <p>
                  Each facility features advanced inventory management systems and is staffed
                  by experienced professionals who understand local market dynamics, ensuring
                  efficiency and reliability at every step.
                </p>
              </div>
            </div>
          </FadeInView>
        </div>
      </section>
    </div>
  );
};
