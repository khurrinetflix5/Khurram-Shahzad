import { CheckCircle2 } from 'lucide-react';
import { IMAGES, RESTAURANT_INFO } from '../data/menuData';
import { FoodImage } from './FoodImage';

const HIGHLIGHTS = [
  'Fresh taste prepared to order every day',
  'Quality ingredients across fast food and bakeshop items',
  'Welcoming dine-in atmosphere and quick takeaway counter',
  'Free home delivery across Kallar Syedan until 02:00 AM',
  'Dedicated to consistent taste and customer satisfaction',
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-black/8 bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-black/8 bg-[#F3EFEC]">
              <FoodImage
                src={IMAGES.bakeshop}
                alt="MidTown bakeshop brownies, cupcakes, and cookies"
                className="h-full min-h-[240px] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-xl border border-black/8 bg-[#F3EFEC]">
              <FoodImage
                src={IMAGES.desserts}
                alt="MidTown Tres Leches, lava sundae, and creme brulee desserts"
                className="h-full min-h-[240px] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#7C1120]">
              Fast Food &amp; Bakeshop
            </p>
            <h2 className="mt-1 font-display text-balance text-3xl font-bold tracking-tight text-[#141112] sm:text-4xl">
              About MIDTOWN
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#3F383A]">
              At <strong className="font-semibold text-[#141112]">MIDTOWN</strong>, every meal
              is built around one promise: <em className="not-italic font-medium text-[#141112]">{RESTAURANT_INFO.tagline}</em> From
              stuffed-crust pizzas, crispy zinger burgers, and loaded fries to rich Belgian
              chocolate brownies, cupcakes, sundaes, and Tres Leches desserts, we bring savory
              fast food and fresh bakeshop craft together under one roof.
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#5C5355]">
              Whether you are stopping by with family for dine-in, picking up a quick takeaway
              box, or ordering late-night free home delivery, our kitchen stays open from{' '}
              <span className="tabular-nums font-semibold text-[#141112]">
                {RESTAURANT_INFO.hours}
              </span>{' '}
              to serve fresh food when cravings strike.
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-black/8 pt-5">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#141112]">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7C1120]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
