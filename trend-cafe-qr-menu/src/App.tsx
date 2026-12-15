import { Flame, QrCode, Search, Sparkles, UtensilsCrossed, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DietaryBadge } from './components/DietaryBadge';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { QrGenerator } from './components/QrGenerator';
import { CAFE_CONFIG, CATEGORIES, MENU_ITEMS } from './data/menuData';
import type { MenuItem } from './types/menu';

export default function App() {
  const params = new URLSearchParams(window.location.search);
  const tableNumber = params.get('table');
  const [showQrAdmin, setShowQrAdmin] = useState(params.get('view') === 'qr');

  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [highlightsOnly, setHighlightsOnly] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const featuredItems = useMemo(
    () =>
      MENU_ITEMS.filter(
        (item) =>
          (item.isMostOrdered || item.isRecommended) &&
          (!vegOnly || item.dietary === 'veg')
      ),
    [vegOnly]
  );

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (vegOnly && item.dietary !== 'veg') return false;
      if (highlightsOnly && !item.isMostOrdered && !item.isRecommended) return false;
      if (activeCategory !== 'all' && item.categoryId !== activeCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = item.name.toLowerCase().includes(q);
        const matchDesc = item.description?.toLowerCase().includes(q);
        if (!matchName && !matchDesc) return false;
      }
      return true;
    });
  }, [vegOnly, highlightsOnly, activeCategory, searchQuery]);

  if (showQrAdmin) {
    return <QrGenerator onBack={() => setShowQrAdmin(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 pb-20">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#FAF8F5]/95 backdrop-blur-md">
        <div className="mx-auto max-w-xl px-4 pt-3.5 pb-2.5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-stone-900">
                {CAFE_CONFIG.name}
              </h1>
              <p className="text-xs text-stone-500">{CAFE_CONFIG.tagline}</p>
            </div>

            <div className="flex items-center gap-2">
              {tableNumber && (
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                  Table {tableNumber}
                </span>
              )}
              <button
                onClick={() => setShowQrAdmin(true)}
                title="Generate Table QR Codes"
                className="rounded-full border border-stone-200 bg-white p-2 text-stone-600 hover:bg-stone-100"
              >
                <QrCode className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative mt-3">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dosa, paneer, pasta, fries..."
              className="w-full rounded-xl border border-stone-200 bg-white py-2 pr-9 pl-9 text-sm placeholder:text-stone-400 focus:border-stone-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Filter Chips */}
          <div className="mt-2.5 flex items-center gap-2">
            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${vegOnly
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                  : 'border-stone-200 bg-white text-stone-600'
                }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              Veg Only
            </button>

            <button
              onClick={() => setHighlightsOnly(!highlightsOnly)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition ${highlightsOnly
                  ? 'border-amber-600 bg-amber-50 text-amber-900'
                  : 'border-stone-200 bg-white text-stone-600'
                }`}
            >
              <Flame className="h-3.5 w-3.5 text-amber-600" />
              Bestsellers
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="no-scrollbar mx-auto flex max-w-xl gap-1.5 overflow-x-auto border-t border-stone-200/60 px-4 py-2">
          <button
            onClick={() => setActiveCategory('all')}
            className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${activeCategory === 'all'
                ? 'bg-stone-900 text-white'
                : 'bg-white text-stone-600 hover:bg-stone-100'
              }`}
          >
            All Items
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${activeCategory === cat.id
                  ? 'bg-stone-900 text-white'
                  : 'bg-white text-stone-600 hover:bg-stone-100'
                }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-xl">
        {/* Show Carousel when browsing default view */}
        {!searchQuery && !highlightsOnly && activeCategory === 'all' && (
          <FeaturedCarousel items={featuredItems} onSelectItem={setSelectedItem} />
        )}

        {/* Categorized Sections */}
        <div className="space-y-6 px-4 pt-4">
          {CATEGORIES.map((category) => {
            const itemsInCat = filteredItems.filter((i) => i.categoryId === category.id);
            if (itemsInCat.length === 0) return null;

            return (
              <section key={category.id} className="scroll-mt-40">
                <div className="mb-2.5 border-b border-stone-200 pb-1.5">
                  <h2 className="text-base font-bold text-stone-900">{category.name}</h2>
                  {category.subtitle && (
                    <p className="text-xs text-stone-500">{category.subtitle}</p>
                  )}
                </div>

                <div className="divide-y divide-stone-200/70 rounded-2xl border border-stone-200/80 bg-white px-3.5 shadow-2xs">
                  {itemsInCat.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setSelectedItem(item)}
                      className={`flex cursor-pointer items-start justify-between gap-3 py-3.5 transition active:bg-stone-50 ${!item.isAvailable ? 'opacity-50' : ''
                        }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <DietaryBadge type={item.dietary} />
                          <h3 className="text-sm font-semibold text-stone-900">{item.name}</h3>
                        </div>

                        {/* Tags */}
                        {(item.isMostOrdered || item.isRecommended || !item.isAvailable) && (
                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {item.isMostOrdered && (
                              <span className="inline-flex items-center gap-0.5 rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                                <Flame className="h-2.5 w-2.5 text-amber-600" /> Most Ordered
                              </span>
                            )}
                            {item.isRecommended && (
                              <span className="inline-flex items-center gap-0.5 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">
                                <Sparkles className="h-2.5 w-2.5 text-emerald-600" /> Recommended
                              </span>
                            )}
                            {!item.isAvailable && (
                              <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-semibold text-rose-700">
                                Sold Out
                              </span>
                            )}
                          </div>
                        )}

                        {item.description && (
                          <p className="mt-1 text-xs leading-relaxed text-stone-500">
                            {item.description}
                          </p>
                        )}

                        {item.choiceGroups && item.choiceGroups.length > 0 && (
                          <span className="mt-1.5 inline-block text-[11px] font-medium text-amber-700">
                            Tap to view included choices →
                          </span>
                        )}

                        {/* Price / Variants */}
                        <div className="mt-2">
                          {item.price !== undefined ? (
                            <span className="text-sm font-bold text-stone-900">₹{item.price}</span>
                          ) : (
                            <div className="flex flex-wrap gap-2">
                              {item.variants?.map((v) => (
                                <span
                                  key={v.label}
                                  className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-800"
                                >
                                  <span
                                    className={`h-1.5 w-1.5 rounded-full ${v.dietary === 'veg' ? 'bg-emerald-600' : 'bg-rose-600'
                                      }`}
                                  />
                                  {v.label}: ₹{v.price}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Optional Thumbnail */}
                      {item.imageUrl && (
                        <img
                          // src={item.imageUrl}
                          src={'images/menu/indian-breakfast.webp'} // test image for UX
                          alt={item.name}
                          loading="lazy"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).style.display = 'none';
                          }}
                          className="h-20 w-20 shrink-0 rounded-xl object-cover bg-stone-100"
                        />
                      )}
                    </div>
                  ))}
                </div>

                {/* Category Add-ons Box */}
                {category.addOns && category.addOns.length > 0 && (
                  <div className="mt-2 rounded-xl border border-dashed border-stone-300 bg-stone-100/70 px-3.5 py-2 text-xs text-stone-600">
                    <span className="font-semibold text-stone-800">Add-ons: </span>
                    {category.addOns.map((a, idx) => (
                      <span key={a.name}>
                        {a.name} (+₹{a.price})
                        {idx < category.addOns!.length - 1 ? ' • ' : ''}
                      </span>
                    ))}
                  </div>
                )}
              </section>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="py-16 text-center">
              <UtensilsCrossed className="mx-auto h-8 w-8 text-stone-300" />
              <p className="mt-2 text-sm font-medium text-stone-600">No matching items found</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setVegOnly(false);
                  setHighlightsOnly(false);
                  setActiveCategory('all');
                }}
                className="mt-3 text-xs font-semibold text-amber-700 underline"
              >
                Reset all filters
              </button>
            </div>
          )}

          {/* Footer Notes */}
          <footer className="rounded-2xl bg-stone-200/50 p-4 text-center text-xs leading-relaxed text-stone-500">
            {CAFE_CONFIG.footerNote}
          </footer>
        </div>
      </main>

      {/* Item Spotlight Modal (Bottom Sheet on Mobile) */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 backdrop-blur-xs sm:items-center sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-5 shadow-xl sm:rounded-3xl"
          >
            {selectedItem.imageUrl && (
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.name}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
                className="mb-4 h-48 w-full rounded-2xl object-cover"
              />
            )}

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <DietaryBadge type={selectedItem.dietary} />
                <h3 className="text-lg font-bold text-stone-900">{selectedItem.name}</h3>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="rounded-full bg-stone-100 p-1.5 text-stone-500 hover:text-stone-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selectedItem.description && (
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {selectedItem.description}
              </p>
            )}

            {/* Structured Choices Breakdown */}
            {selectedItem.choiceGroups && selectedItem.choiceGroups.length > 0 && (
              <div className="mt-4 space-y-3 rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-3.5">
                {selectedItem.choiceGroups.map((group) => (
                  <div key={group.title}>
                    <p className="text-xs font-bold tracking-wide text-stone-800 uppercase">
                      {group.title}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {group.options.map((opt) => (
                        <span
                          key={opt}
                          className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 shadow-2xs"
                        >
                          {opt}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                {selectedItem.includedSides && (
                  <p className="border-t border-stone-200/80 pt-2 text-xs font-medium text-emerald-800">
                    ✓ {selectedItem.includedSides}
                  </p>
                )}
              </div>
            )}

            <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
              <div>
                <span className="text-xs text-stone-400">Price</span>
                <p className="text-lg font-bold text-stone-900">
                  {selectedItem.price
                    ? `₹${selectedItem.price}`
                    : selectedItem.variants?.map((v) => `${v.label} ₹${v.price}`).join(' / ')}
                </p>
              </div>
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
                Let your server know your picks
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}