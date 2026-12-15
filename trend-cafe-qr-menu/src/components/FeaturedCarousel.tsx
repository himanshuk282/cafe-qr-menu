import { Flame, Sparkles, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';
import type { MenuItem } from '../types/menu';
import { DietaryBadge } from './DietaryBadge';

interface Props {
  items: MenuItem[];
  onSelectItem: (item: MenuItem) => void;
}

function FeaturedCard({ item, onSelect }: { item: MenuItem; onSelect: () => void }) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      onClick={onSelect}
      className="group flex w-56 shrink-0 flex-col overflow-hidden rounded-2xl border border-stone-200/80 bg-white text-left shadow-xs transition active:scale-[0.98]"
    >
      <div className="relative h-32 w-full bg-stone-100">
        {item.imageUrl && !imgError ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-amber-50 to-stone-100 text-stone-400">
            <UtensilsCrossed className="h-6 w-6 opacity-50" />
            <span className="mt-1 text-[10px] font-medium tracking-wide uppercase">Photo Coming Soon</span>
          </div>
        )}

        {/* Pill Badge */}
        <div className="absolute top-2.5 left-2.5 flex gap-1.5">
          {item.isMostOrdered && (
            <span className="inline-flex items-center gap-1 rounded-full bg-stone-900/85 px-2.5 py-0.5 text-[11px] font-medium text-amber-300 backdrop-blur-xs">
              <Flame className="h-3 w-3 fill-amber-400 text-amber-400" />
              Most Ordered
            </span>
          )}
          {item.isRecommended && !item.isMostOrdered && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-900/85 px-2.5 py-0.5 text-[11px] font-medium text-emerald-100 backdrop-blur-xs">
              <Sparkles className="h-3 w-3 text-emerald-300" />
              Chef&apos;s Pick
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 text-sm font-semibold text-stone-900">{item.name}</h3>
            <DietaryBadge type={item.dietary} />
          </div>
          {item.description && (
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-500">
              {item.description}
            </p>
          )}
        </div>

        <div className="mt-2.5 flex items-center justify-between border-t border-stone-100 pt-2">
          <span className="text-sm font-bold text-stone-900">
            {item.price
              ? `₹${item.price}`
              : item.variants
                ? `₹${item.variants[0].price} / ₹${item.variants[1].price}`
                : ''}
          </span>
          <span className="text-[11px] font-medium text-amber-700">View →</span>
        </div>
      </div>
    </button>
  );
}

export function FeaturedCarousel({ items, onSelectItem }: Props) {
  if (items.length === 0) return null;

  return (
    <section className="pt-4 pb-2">
      <div className="mb-2.5 flex items-center justify-between px-4">
        <h2 className="text-xs font-bold tracking-wider text-stone-500 uppercase">
          Popular &amp; Recommended
        </h2>
        <span className="text-[11px] text-stone-400">Swipe →</span>
      </div>
      <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-2">
        {items.map((item) => (
          <FeaturedCard key={item.id} item={item} onSelect={() => onSelectItem(item)} />
        ))}
      </div>
    </section>
  );
}