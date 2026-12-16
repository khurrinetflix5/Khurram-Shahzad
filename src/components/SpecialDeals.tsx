import { Check, Plus } from 'lucide-react';
import { useState } from 'react';
import { formatPrice, SPECIAL_DEALS } from '../data/menuData';
import type { DealItem } from '../types/menu';
import { FoodImage } from './FoodImage';

interface SpecialDealsProps {
  onAddToCart: (params: {
    itemId: string;
    name: string;
    categoryLabel: string;
    variantLabel?: string;
    unitPrice: number | null;
    image: string;
  }) => void;
}

function DealCard({
  deal,
  onAddToCart,
}: {
  deal: DealItem;
  onAddToCart: SpecialDealsProps['onAddToCart'];
}) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    deal.variants?.[0]?.id ?? ''
  );
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant = deal.variants?.find((v) => v.id === selectedVariantId);
  const effectivePrice = activeVariant ? activeVariant.price : deal.price;

  const handleAdd = () => {
    onAddToCart({
      itemId: deal.id,
      name: deal.name,
      categoryLabel: 'Special Deals',
      variantLabel: activeVariant?.label,
      unitPrice: effectivePrice,
      image: deal.image,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-black/8 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#1F1A1B]">
        <FoodImage
          src={deal.image}
          alt={deal.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
        />
        <div className="absolute right-4 bottom-3 left-4 flex items-baseline justify-between gap-2 text-white">
          <h3 className="font-display text-xl font-bold tracking-tight">{deal.name}</h3>
          <span className="tabular-nums text-lg font-bold text-white">
            {formatPrice(effectivePrice)}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <ul className="space-y-1.5 text-sm text-[#3F383A]">
            {deal.includes.map((line) => (
              <li key={line} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C1120]"
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          {deal.variants && deal.variants.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-xs font-semibold text-[#5C5355]">Select Size</p>
              <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-[#F3EFEC] p-1">
                {deal.variants.map((variant) => {
                  const active = variant.id === selectedVariantId;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`min-h-[40px] rounded-md px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-[#7C1120] shadow-sm'
                          : 'text-[#5C5355] hover:text-[#141112]'
                      }`}
                    >
                      {variant.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-black/8 pt-4">
          <div>
            <p className="text-xs text-[#5C5355]">Deal Price</p>
            <p className="tabular-nums text-lg font-bold text-[#7C1120]">
              {formatPrice(effectivePrice)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C1120] cursor-pointer ${
              justAdded
                ? 'bg-[#141112] text-white'
                : 'bg-[#7C1120] text-white hover:bg-[#580B16]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Add Deal</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function SpecialDeals({ onAddToCart }: SpecialDealsProps) {
  return (
    <section id="deals" className="bg-[#FAF8F6] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 border-b border-black/8 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#7C1120]">
              Value Combos &amp; Pizza Specials
            </p>
            <h2 className="mt-1 font-display text-balance text-3xl font-bold tracking-tight text-[#141112] sm:text-4xl">
              Special Deals
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5C5355]">
            Built for sharing with friends and family. Add any combo straight to your WhatsApp
            order for dine-in, takeaway, or free home delivery.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SPECIAL_DEALS.map((deal) => (
            <DealCard key={deal.id} deal={deal} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
}
