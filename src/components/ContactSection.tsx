import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-black/8 bg-[#FAF8F6] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between rounded-xl border border-black/8 bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#7C1120]">
                Visit or Order Direct
              </p>
              <h2 className="mt-1 font-display text-balance text-3xl font-bold tracking-tight text-[#141112]">
                Contact &amp; Location
              </h2>
              <p className="mt-2 text-sm text-[#5C5355]">
                Reach us by phone or WhatsApp for dine-in reservations, takeaway pickup, or
                free home delivery.
              </p>

              <dl className="mt-6 space-y-5 border-t border-black/8 pt-6">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#7C1120]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#5C5355]">Phone &amp; WhatsApp</dt>
                    <dd className="mt-0.5 tabular-nums text-base font-bold text-[#141112]">
                      <a
                        href={RESTAURANT_INFO.phoneHref}
                        className="hover:text-[#7C1120] transition-colors"
                      >
                        {RESTAURANT_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#7C1120]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#5C5355]">Address</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed font-medium text-[#141112]">
                      {RESTAURANT_INFO.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#7C1120]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#5C5355]">Business Hours</dt>
                    <dd className="mt-0.5 tabular-nums text-sm font-semibold text-[#141112]">
                      {RESTAURANT_INFO.hours}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-black/8 pt-6">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-black/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#141112] transition-colors hover:border-[#7C1120] hover:text-[#7C1120] whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#7C1120] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#580B16] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-xl border border-black/8 bg-white lg:col-span-7">
            <div className="relative min-h-[300px] flex-1 bg-[#F3EFEC]">
              <iframe
                title="MidTown Location Map — Butt Plaza, Qasim Market, Pindi Road, Kallar Syedan"
                src={RESTAURANT_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[300px] w-full border-0"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/8 bg-white px-5 py-3.5">
              <p className="text-xs font-medium text-[#5C5355]">
                Butt Plaza, Qasim Market, Pindi Road, Kallar Syedan
              </p>
              <a
                href={RESTAURANT_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7C1120] hover:underline whitespace-nowrap"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
