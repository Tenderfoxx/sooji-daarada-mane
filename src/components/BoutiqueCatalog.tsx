import { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Grid2X2,
  Grid3X3,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  COLLECTIONS,
  COLOR_SWATCHES,
  CollectionSlug,
  ColorFamily,
  PRODUCTS,
  Product,
} from '../data/catalog';
import { ProductCard } from './ProductCard';

export type PriceBand = 'all' | 'under-5k' | '5k-15k' | '15k-25k' | 'over-25k';

interface BoutiqueCatalogProps {
  activeCollection: CollectionSlug;
  onChangeCollection: (slug: CollectionSlug) => void;
  priceBand: PriceBand;
  onChangePriceBand: (band: PriceBand) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onFilterDrawerChange?: (isOpen: boolean) => void;
}

type SortMode = 'recommended' | 'new-in' | 'price-asc' | 'price-desc';

const CRAFTS: Product['craftTechnique'][] = [
  'Sandur Lambani',
  'Kasuti Handwork',
  'Ilkal & Lambani',
  'Kalamkari–Lambani Fusion',
  'Tribal Mirrorwork',
];

const PRICE_BANDS: { id: PriceBand; label: string }[] = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-5k', label: 'Under ₹5,000' },
  { id: '5k-15k', label: '₹5,000 – ₹15,000' },
  { id: '15k-25k', label: '₹15,000 – ₹25,000' },
  { id: 'over-25k', label: 'Above ₹25,000' },
];

export function BoutiqueCatalog({
  activeCollection,
  onChangeCollection,
  priceBand,
  onChangePriceBand,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onAddToBag,
  onFilterDrawerChange,
}: BoutiqueCatalogProps) {
  const [sortMode, setSortMode] = useState<SortMode>('recommended');
  const [selectedCrafts, setSelectedCrafts] = useState<Product['craftTechnique'][]>([]);
  const [selectedColors, setSelectedColors] = useState<ColorFamily[]>([]);
  const [onlyLastOne, setOnlyLastOne] = useState(false);
  const [onlyStitchedBlouse, setOnlyStitchedBlouse] = useState(false);
  const [denseGrid, setDenseGrid] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const setMobileDrawer = (open: boolean) => {
    setMobileFiltersOpen(open);
    onFilterDrawerChange?.(open);
  };

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    department: true,
    craft: true,
    edition: true,
    price: true,
    color: true,
  });

  const toggleGroup = (key: string) =>
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));

  const toggleCraft = (craft: Product['craftTechnique']) => {
    setSelectedCrafts((prev) =>
      prev.includes(craft) ? prev.filter((c) => c !== craft) : [...prev, craft]
    );
  };

  const toggleColor = (color: ColorFamily) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const clearAllFilters = () => {
    onChangeCollection('all');
    setSelectedCrafts([]);
    setSelectedColors([]);
    onChangePriceBand('all');
    setOnlyLastOne(false);
    setOnlyStitchedBlouse(false);
  };

  const activeFilterCount =
    (activeCollection !== 'all' ? 1 : 0) +
    selectedCrafts.length +
    selectedColors.length +
    (priceBand !== 'all' ? 1 : 0) +
    (onlyLastOne ? 1 : 0) +
    (onlyStitchedBlouse ? 1 : 0);

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (activeCollection !== 'all') {
      list = list.filter((p) => p.collection === activeCollection);
    }
    if (selectedCrafts.length > 0) {
      list = list.filter((p) => selectedCrafts.includes(p.craftTechnique));
    }
    if (selectedColors.length > 0) {
      list = list.filter((p) => selectedColors.includes(p.colorFamily));
    }
    if (onlyLastOne) {
      list = list.filter((p) => p.stockLeft === 1);
    }
    if (onlyStitchedBlouse) {
      list = list.filter((p) => p.hasStitchedBlouse);
    }
    if (priceBand === 'under-5k') {
      list = list.filter((p) => p.price < 5000);
    } else if (priceBand === '5k-15k') {
      list = list.filter((p) => p.price >= 5000 && p.price <= 15000);
    } else if (priceBand === '15k-25k') {
      list = list.filter((p) => p.price > 15000 && p.price <= 25000);
    } else if (priceBand === 'over-25k') {
      list = list.filter((p) => p.price > 25000);
    }

    if (sortMode === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortMode === 'new-in') {
      list.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    } else {
      list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }

    return list;
  }, [
    activeCollection,
    selectedCrafts,
    selectedColors,
    priceBand,
    onlyLastOne,
    onlyStitchedBlouse,
    sortMode,
  ]);

  const activeCollectionMeta = COLLECTIONS.find((c) => c.slug === activeCollection);

  const FilterPanel = (
    <div className="divide-y divide-[#EAEAEA] text-xs">
      {/* Department */}
      <div className="pb-5">
        <button
          type="button"
          onClick={() => toggleGroup('department')}
          className="w-full flex items-center justify-between py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#111111] cursor-pointer"
        >
          <span>Department</span>
          {openGroups.department ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>

        {openGroups.department && (
          <ul className="mt-3 space-y-2">
            <li>
              <button
                type="button"
                onClick={() => onChangeCollection('all')}
                className={`w-full flex items-center justify-between text-left cursor-pointer ${
                  activeCollection === 'all'
                    ? 'font-semibold text-[#000000] underline underline-offset-4'
                    : 'text-[#555555] hover:text-[#000000]'
                }`}
              >
                <span>All Handcrafted Works</span>
                <span className="text-[11px] text-[#888888]">{PRODUCTS.length}</span>
              </button>
            </li>
            {COLLECTIONS.map((col) => {
              const count = PRODUCTS.filter((p) => p.collection === col.slug).length;
              const active = activeCollection === col.slug;
              return (
                <li key={col.slug}>
                  <button
                    type="button"
                    onClick={() => onChangeCollection(col.slug)}
                    className={`w-full flex items-center justify-between text-left cursor-pointer ${
                      active
                        ? 'font-semibold text-[#000000] underline underline-offset-4'
                        : 'text-[#555555] hover:text-[#000000]'
                    }`}
                  >
                    <span>{col.title}</span>
                    <span className="text-[11px] text-[#888888]">{count}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Craft Technique */}
      <div className="py-5">
        <button
          type="button"
          onClick={() => toggleGroup('craft')}
          className="w-full flex items-center justify-between py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#111111] cursor-pointer"
        >
          <span>Craft Technique</span>
          {openGroups.craft ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>

        {openGroups.craft && (
          <div className="mt-3 space-y-2.5">
            {CRAFTS.map((craft) => (
              <label
                key={craft}
                className="flex items-center gap-2.5 text-[#333333] hover:text-black cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={selectedCrafts.includes(craft)}
                  onChange={() => toggleCraft(craft)}
                  className="w-3.5 h-3.5 accent-[#111111] cursor-pointer"
                />
                <span>{craft}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Edition */}
      <div className="py-5">
        <button
          type="button"
          onClick={() => toggleGroup('edition')}
          className="w-full flex items-center justify-between py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#111111] cursor-pointer"
        >
          <span>Edition &amp; Fit</span>
          {openGroups.edition ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>

        {openGroups.edition && (
          <div className="mt-3 space-y-2.5">
            <label className="flex items-center gap-2.5 text-[#333333] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyLastOne}
                onChange={(e) => setOnlyLastOne(e.target.checked)}
                className="w-3.5 h-3.5 accent-[#111111] cursor-pointer"
              />
              <span>One-of-One Singular Editions</span>
            </label>
            <label className="flex items-center gap-2.5 text-[#333333] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyStitchedBlouse}
                onChange={(e) => setOnlyStitchedBlouse(e.target.checked)}
                className="w-3.5 h-3.5 accent-[#111111] cursor-pointer"
              />
              <span>Ready / Stitched Blouse</span>
            </label>
          </div>
        )}
      </div>

      {/* Price Band */}
      <div className="py-5">
        <button
          type="button"
          onClick={() => toggleGroup('price')}
          className="w-full flex items-center justify-between py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#111111] cursor-pointer"
        >
          <span>Price (INR)</span>
          {openGroups.price ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>

        {openGroups.price && (
          <div className="mt-3 space-y-2">
            {PRICE_BANDS.map((band) => (
              <label
                key={band.id}
                className="flex items-center gap-2.5 text-[#333333] hover:text-black cursor-pointer select-none"
              >
                <input
                  type="radio"
                  name="price-band"
                  checked={priceBand === band.id}
                  onChange={() => onChangePriceBand(band.id)}
                  className="w-3.5 h-3.5 accent-[#111111] cursor-pointer"
                />
                <span>{band.label}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Color Swatch Filter */}
      <div className="pt-5">
        <button
          type="button"
          onClick={() => toggleGroup('color')}
          className="w-full flex items-center justify-between py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#111111] cursor-pointer"
        >
          <span>Color Palette</span>
          {openGroups.color ? (
            <ChevronUp className="w-3.5 h-3.5" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" />
          )}
        </button>

        {openGroups.color && (
          <div className="mt-3 flex flex-wrap gap-2">
            {COLOR_SWATCHES.map((swatch) => {
              const selected = selectedColors.includes(swatch.name);
              return (
                <button
                  key={swatch.name}
                  type="button"
                  title={swatch.name}
                  onClick={() => toggleColor(swatch.name)}
                  className={`tactile-btn inline-flex items-center gap-1.5 px-2.5 py-1.5 border text-[11px] cursor-pointer ${
                    selected
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#E0E0E0] bg-white text-[#333333] hover:border-[#111111]'
                  }`}
                >
                  <span
                    style={{ backgroundColor: swatch.hex }}
                    className="w-2.5 h-2.5 rounded-full border border-black/20 shrink-0"
                  />
                  <span>{swatch.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <section id="boutique" className="py-10 sm:py-16 lg:py-20 bg-[#FCFBFA] border-b border-[#E6E3DD]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Clean Shop Masthead */}
        <div className="pb-5 sm:pb-6 border-b border-[#E6E3DD] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex items-baseline justify-between md:block max-w-xl">
            <h2 className="font-editorial text-[1.9rem] sm:text-4xl lg:text-[2.75rem] text-[#141413] leading-tight">
              {activeCollectionMeta ? activeCollectionMeta.title : 'All Pieces'}
            </h2>
            <span className="md:hidden text-xs text-[#666666]">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileDrawer(true)}
              className="tactile-btn lg:hidden inline-flex items-center justify-center gap-2 px-3.5 py-2.5 border border-[#141413] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
            </button>

            <span className="hidden md:inline text-xs text-[#666666]">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
            </span>

            <div className="hidden xl:flex items-center border border-[#E0E0E0]">
              <button
                type="button"
                onClick={() => setDenseGrid(false)}
                aria-label="3 column editorial grid"
                className={`p-2 cursor-pointer ${
                  !denseGrid ? 'bg-[#111111] text-white' : 'text-[#666666] hover:text-black'
                }`}
              >
                <Grid2X2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setDenseGrid(true)}
                aria-label="4 column compact grid"
                className={`p-2 border-l border-[#E0E0E0] cursor-pointer ${
                  denseGrid ? 'bg-[#111111] text-white' : 'text-[#666666] hover:text-black'
                }`}
              >
                <Grid3X3 className="w-3.5 h-3.5" />
              </button>
            </div>

            <label htmlFor="plp-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="plp-sort"
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as SortMode)}
              className="w-full sm:w-auto border border-[#CCCCCC] bg-white px-3 py-2.5 sm:py-2 text-xs font-medium uppercase tracking-[0.1em] text-[#111111] focus:outline-none focus:border-[#111111] cursor-pointer"
            >
              <option value="recommended">Sort: Curated</option>
              <option value="new-in">Sort: Recent Works</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeFilterCount > 0 && (
          <div className="py-3.5 border-b border-[#EFEFEF] flex flex-wrap items-center gap-2 text-[11px]">
            <span className="uppercase tracking-[0.14em] text-[#767676] mr-1">Refined by:</span>
            {activeCollection !== 'all' && (
              <button
                type="button"
                onClick={() => onChangeCollection('all')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F3F3F3] text-[#111111] cursor-pointer hover:bg-[#E5E5E5]"
              >
                <span>{activeCollectionMeta?.title}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {selectedCrafts.map((craft) => (
              <button
                key={craft}
                type="button"
                onClick={() => toggleCraft(craft)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F3F3F3] text-[#111111] cursor-pointer hover:bg-[#E5E5E5]"
              >
                <span>{craft}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
            {selectedColors.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => toggleColor(color)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F3F3F3] text-[#111111] cursor-pointer hover:bg-[#E5E5E5]"
              >
                <span>{color}</span>
                <X className="w-3 h-3" />
              </button>
            ))}
            {priceBand !== 'all' && (
              <button
                type="button"
                onClick={() => onChangePriceBand('all')}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F3F3F3] text-[#111111] cursor-pointer hover:bg-[#E5E5E5]"
              >
                <span>{PRICE_BANDS.find((b) => b.id === priceBand)?.label}</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {onlyLastOne && (
              <button
                type="button"
                onClick={() => setOnlyLastOne(false)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#111111] text-white cursor-pointer"
              >
                <span>One of One</span>
                <X className="w-3 h-3" />
              </button>
            )}
            {onlyStitchedBlouse && (
              <button
                type="button"
                onClick={() => setOnlyStitchedBlouse(false)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F3F3F3] text-[#111111] cursor-pointer"
              >
                <span>Stitched Blouse</span>
                <X className="w-3 h-3" />
              </button>
            )}
            <button
              type="button"
              onClick={clearAllFilters}
              className="ml-2 underline underline-offset-4 text-[#555555] hover:text-black cursor-pointer"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Classic Net-a-Porter Two-Column Format: Sticky Left Facets + Spacious Clean Product Grid */}
        <div className="pt-7 flex items-start gap-8 xl:gap-10">
          <aside className="hidden lg:block w-56 xl:w-60 shrink-0 sticky top-[132px]">
            {FilterPanel}
          </aside>

          <div className="flex-1 min-w-0">
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center border border-[#E5E5E5] bg-[#FAFAFA] px-6">
                <p className="font-editorial text-2xl text-[#111111]">
                  No Handcrafted Works Match This Selection
                </p>
                <p className="mt-2 text-xs text-[#666666]">
                  Try broadening your craft, price band, or color filters to view our full Sandur
                  archive.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="tactile-btn mt-6 px-7 py-3 bg-[#111111] text-white text-[11px] font-semibold uppercase tracking-[0.18em] cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div
                className={`grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-x-6 sm:gap-y-9 ${
                  denseGrid ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-3'
                }`}
              >
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isSaved={wishlistIds.includes(product.id)}
                    onQuickView={onQuickView}
                    onAddToBag={onAddToBag}
                    onToggleWishlist={onToggleWishlist}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer (z-[60] cleanly above Navbar) */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden animate-backdrop-fade">
          <div
            className="absolute inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setMobileDrawer(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[86vw] max-w-xs bg-white text-[#111111] flex flex-col shadow-2xl">
            <div className="px-5 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.16em]">Filter &amp; Refine</span>
              <button
                type="button"
                onClick={() => setMobileDrawer(false)}
                aria-label="Close filters"
                className="w-10 h-10 -mr-2 flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain p-5">
              {FilterPanel}
            </div>
            <div className="p-4 border-t border-[#E5E5E5] flex gap-2">
              <button
                type="button"
                onClick={clearAllFilters}
                className="flex-1 py-3 border border-[#CCCCCC] text-[11px] font-semibold uppercase tracking-[0.14em] cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setMobileDrawer(false)}
                className="flex-1 py-3 bg-[#111111] text-white text-[11px] font-semibold uppercase tracking-[0.14em] cursor-pointer"
              >
                View ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
