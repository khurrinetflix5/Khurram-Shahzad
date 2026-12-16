import { ArrowRight, Clock, ShoppingBag, Store, Truck, Utensils } from 'lucide-react';
import { IMAGES, RESTAURANT_INFO } from '../data/menuData';
import { FoodImage } from './FoodImage';

interface HeroProps {
  onOrderNow: () => void;
}

export function Hero({ onOrderNow }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#141112] text-white"
    >
      {/* Subtle animated warm burgundy backdrop glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-[480px] w-[480px] rounded-full bg-[#7C1120]/45 blur-[110px] animate-subtle-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[360px] w-[420px] rounded-full bg-[#9E1B2E]/25 blur-[120px] animate-subtle-glow"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-10 sm:px-6 lg:px-8 lg:pt-14 lg:pb-12">
        {/* 2-Column Balanced Hero Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-6 animate-fade-in-up">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#F3C6CC]">
              <span>Fast Food Restaurant &amp; Bakeshop</span>
              <span aria-hidden="true">·</span>
              <a
                href="#deals"
                className="underline decoration-[#F3C6CC]/50 underline-offset-4 transition-colors hover:text-white"
              >
                Special Combo Deals &amp; Pizza Wow Double
              </a>
            </div>

            <h1 className="font-display text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {RESTAURANT_INFO.headline}
            </h1>

            <p className="mt-4 max-w-xl text-lg font-medium text-white/90 sm:text-xl">
              {RESTAURANT_INFO.tagline}
            </p>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
              Oven-baked stuffed crust pizzas, crispy zinger burgers, creamy pasta, toasted
              Mexican rolls, and fresh bakeshop brownies, sundaes, cupcakes, and desserts.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOrderNow}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7C1120] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#9E1B2E] active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Order Now</span>
              </button>

              <a
                href="#menu"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/12 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-white/10 bg-[#1F1A1B] sm:min-h-[360px]">
              <FoodImage
                src={IMAGES.heroFeast}
                alt="MidTown crispy Zinger burger and freshly baked pizza feast"
                eager
                className="h-full w-full object-cover lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-white/80">Kallar Syedan</p>
                  <p className="font-display text-lg font-semibold text-white">
                    Signature Burgers, Pizzas &amp; Bakeshop
                  </p>
                </div>
                <a
                  href="#deals"
                  className="rounded-lg bg-[#7C1120] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#9E1B2E] whitespace-nowrap shrink-0"
                >
                  View Deals
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Service & Hours Strip */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-white/10 rounded-xl border border-white/10 bg-white/[0.04] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="flex items-center gap-3.5 px-5 py-4">
            <Clock className="h-5 w-5 shrink-0 text-[#E68A96]" aria-hidden="true" />
            <div>
              <p className="text-xs text-white/65">Open Daily</p>
              <p className="tabular-nums text-sm font-semibold text-white">
                {RESTAURANT_INFO.hours}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-5 py-4">
            <Utensils className="h-5 w-5 shrink-0 text-[#E68A96]" aria-hidden="true" />
            <div>
              <p className="text-xs text-white/65">Restaurant Seating</p>
              <p className="text-sm font-semibold text-white">Dine In</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-5 py-4">
            <Store className="h-5 w-5 shrink-0 text-[#E68A96]" aria-hidden="true" />
            <div>
              <p className="text-xs text-white/65">Quick Pickup</p>
              <p className="text-sm font-semibold text-white">Take Away</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 px-5 py-4">
            <Truck className="h-5 w-5 shrink-0 text-[#E68A96]" aria-hidden="true" />
            <div>
              <p className="text-xs text-white/65">Doorstep Service</p>
              <p className="text-sm font-semibold text-white">Free Home Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
