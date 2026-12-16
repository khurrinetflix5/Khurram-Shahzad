import { MENU_CATEGORIES, RESTAURANT_INFO } from '../data/menuData';
import type { MenuCategoryId } from '../types/menu';

interface FooterProps {
  onSelectCategory: (category: MenuCategoryId) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#141112] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a href="#top" className="font-display text-2xl font-bold tracking-tight text-white">
              MIDTOWN
            </a>
            <p className="mt-2 text-sm font-medium text-[#F3C6CC]">
              {RESTAURANT_INFO.type}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
              {RESTAURANT_INFO.headline}. {RESTAURANT_INFO.tagline}
            </p>
            <p className="mt-4 text-xs text-white/60">
              Dine In · Take Away · Free Home Delivery
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-wide text-white/60">Navigation</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <a href="#top" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#deals" className="hover:text-white transition-colors">
                  Special Deals
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-white transition-colors">
                  Food Menu
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact &amp; Location
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white/60">Menu Categories</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/85">
              {MENU_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href="#menu"
                    onClick={() => onSelectCategory(category.id)}
                    className="hover:text-[#F3C6CC] transition-colors"
                  >
                    {category.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white/60">
              Contact &amp; Hours
            </h3>
            <div className="mt-4 space-y-3 text-sm text-white/85">
              <p>
                <span className="block text-xs text-white/55">Phone / WhatsApp</span>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="tabular-nums font-semibold text-white hover:text-[#F3C6CC]"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="block text-xs text-white/55">Address</span>
                <span>{RESTAURANT_INFO.address}</span>
              </p>
              <p>
                <span className="block text-xs text-white/55">Business Hours</span>
                <span className="tabular-nums font-semibold">{RESTAURANT_INFO.hours}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} MIDTOWN. All rights reserved.</p>
          <p>Butt Plaza, Qasim Market, Pindi Road, Kallar Syedan.</p>
        </div>
      </div>
    </footer>
  );
}
