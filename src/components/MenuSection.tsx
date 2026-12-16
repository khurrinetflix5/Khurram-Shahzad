import { Check, Info, Plus, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { formatPrice, MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import type { MenuCategoryId, MenuItem } from '../types/menu';
import { FoodImage } from './FoodImage';

interface MenuSectionProps {
  activeCategory: MenuCategoryId;
  onSelectCategory: (category: MenuCategoryId) => void;
  onAddToCart: (params: {
    itemId: string;
    name: string;
    categoryLabel: string;
    variantLabel?: string;
    unitPrice: number | null;
    image: string;
  }) => void;
}

function MenuItemCard({
  item,
  categoryLabel,
  onAddToCart,
}: {
  item: MenuItem;
  categoryLabel: string;
  onAddToCart: MenuSectionProps['onAddToCart'];
}) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    item.variants?.[0]?.id ?? ''
  );
  const [justAdded, setJustAdded] = useState(false);

  const activeVariant = item.variants?.find((v) => v.id === selectedVariantId);
  const effectivePrice = activeVariant ? activeVariant.price : item.price;

  const handleAdd = () => {
    onAddToCart({
      itemId: item.id,
      name: item.name,
      categoryLabel,
      variantLabel: activeVariant?.label,
      unitPrice: effectivePrice,
      image: item.image,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-black/8 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="aspect-[4/3] overflow-hidden bg-[#F3EFEC]">
        <FoodImage
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-xs font-medium text-[#5C5355]">{categoryLabel}</p>
          <h3 className="mt-1 font-display text-lg font-bold text-[#141112]">{item.name}</h3>

          {item.variants && item.variants.length > 0 && (
            <div className="mt-3">
              <div
                className="flex flex-wrap gap-1.5 rounded-lg bg-[#F3EFEC] p-1"
                role="radiogroup"
                aria-label={`${item.name} size or option`}
              >
                {item.variants.map((variant) => {
                  const active = variant.id === selectedVariantId;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setSelectedVariantId(variant.id)}
                      className={`flex-1 min-h-[38px] rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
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

          {item.priceNote && (
            <p className="mt-2.5 text-xs text-[#5C5355]">{item.priceNote}</p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/8 pt-4">
          <span
            className={`tabular-nums font-bold ${
              effectivePrice === null
                ? 'text-xs text-[#7C1120]'
                : 'text-base text-[#141112]'
            }`}
          >
            {formatPrice(effectivePrice)}
          </span>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C1120] cursor-pointer ${
              justAdded
                ? 'bg-[#141112] text-white'
                : 'bg-[#7C1120] text-white hover:bg-[#580B16]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Add to Order</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function MenuSection({
  activeCategory,
  onSelectCategory,
  onAddToCart,
}: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const activeCategoryMeta = useMemo(
    () => MENU_CATEGORIES.find((c) => c.id === activeCategory) ?? MENU_CATEGORIES[0],
    [activeCategory]
  );

  const visibleItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (query) {
      return MENU_ITEMS.filter((item) => {
        const cat = MENU_CATEGORIES.find((c) => c.id === item.category)?.label ?? '';
        return (
          item.name.toLowerCase().includes(query) ||
          cat.toLowerCase().includes(query)
        );
      });
    }
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory, searchQuery]);

  const getCategoryLabel = (categoryId: MenuCategoryId) =>
    MENU_CATEGORIES.find((c) => c.id === categoryId)?.label ?? '';

  return (
    <section id="menu" className="border-t border-black/8 bg-[#F3EFEC] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#7C1120]">
              Freshly Prepared &amp; Baked
            </p>
            <h2 className="mt-1 font-display text-balance text-3xl font-bold tracking-tight text-[#141112] sm:text-4xl">
              Explore the Menu
            </h2>
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C5355]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes or desserts..."
              aria-label="Search menu items"
              className="min-h-[42px] w-full rounded-lg border border-black/12 bg-white pr-9 pl-10 text-sm text-[#141112] placeholder:text-[#5C5355] focus:border-[#7C1120] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#5C5355] hover:text-[#141112] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Category Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-7 flex gap-2 overflow-x-auto pb-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = !searchQuery.trim() && category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSearchQuery('');
                  onSelectCategory(category.id);
                }}
                className={`min-h-[42px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#7C1120] text-white shadow-sm'
                    : 'border border-black/10 bg-white text-[#3F383A] hover:border-[#7C1120]/40 hover:text-[#7C1120]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Active Category Header */}
        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-black/8 pb-4">
          <div>
            <h3 className="font-display text-2xl font-bold text-[#141112]">
              {searchQuery.trim()
                ? `Search results for "${searchQuery.trim()}"`
                : activeCategoryMeta.label}
            </h3>
            <p className="text-sm text-[#5C5355]">
              {searchQuery.trim()
                ? `${visibleItems.length} item${visibleItems.length === 1 ? '' : 's'} matched`
                : activeCategoryMeta.subtitle}
            </p>
          </div>
        </div>

        {/* Transparent pricing note for Pizza & Grill */}
        {!searchQuery.trim() && activeCategory === 'pizza-grill' && (
          <div className="mt-5 flex items-start gap-3 rounded-lg border border-[#7C1120]/20 bg-white px-4 py-3 text-sm text-[#3F383A]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7C1120]" aria-hidden="true" />
            <p>
              Individual Small, Medium, and Large prices for signature pizzas are confirmed on
              WhatsApp when you place your order. <strong className="font-semibold text-[#141112]">Extra Large Kabab Crust Pizza (Rs. 2,499)</strong> and <strong className="font-semibold text-[#141112]">Pizza Wow Double</strong> deals have fixed menu pricing.
            </p>
          </div>
        )}

        {/* Menu Grid */}
        {visibleItems.length === 0 ? (
          <div className="mt-10 rounded-xl border border-black/8 bg-white p-10 text-center">
            <p className="font-display text-lg font-semibold text-[#141112]">
              No items found matching &ldquo;{searchQuery.trim()}&rdquo;
            </p>
            <p className="mt-1 text-sm text-[#5C5355]">
              Try searching for Zinger, Pizza, Brownie, Sundae, or clear the search filter.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-[#7C1120] px-4 py-2 text-sm font-semibold text-white hover:bg-[#580B16] cursor-pointer"
            >
              Show All {activeCategoryMeta.label}
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                categoryLabel={getCategoryLabel(item.category)}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
