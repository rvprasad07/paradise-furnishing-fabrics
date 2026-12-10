"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Check, Plus, ArrowUpRight, ChevronDown } from "lucide-react";
import {
  PRODUCTS,
  WHATSAPP_CATALOG_URL,
  type CategoryFilter,
  type ProductItem,
} from "@/data/products";
import { ExpandingSearch } from "./ExpandingSearch";
import { ScrollTextReveal } from "./ScrollTextReveal";

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Curtains",
  "Blinds",
  "Upholstery & Sofas",
  "Wallpapers",
  "Carpets",
  "Bed Linens",
];

const INITIAL_ALL_COUNT = 8;

interface LookbookSectionProps {
  activeCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  cartMap: Record<string, string>;
  onToggleCart: (product: ProductItem, colorName: string) => void;
  onUpdateColor: (productId: string, colorName: string) => void;
}

export function LookbookSection({
  activeCategory,
  onSelectCategory,
  cartMap,
  onToggleCart,
  onUpdateColor,
}: LookbookSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>(
    {}
  );
  const [showAllInAllTab, setShowAllInAllTab] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      const matchesCat =
        activeCategory === "All" || product.category === activeCategory;
      if (!matchesCat) return false;

      if (!q) return true;
      return (
        product.title.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.spec.toLowerCase().includes(q) ||
        product.tag.toLowerCase().includes(q)
      );
    });

    // Enforce 50/50 Priority Rule: real client photos ALWAYS appear first
    return [...list].sort((a, b) => {
      if (a.isClientPhoto === b.isClientPhoto) return 0;
      return a.isClientPhoto ? -1 : 1;
    });
  }, [activeCategory, searchQuery]);

  const isAllDefaultView =
    activeCategory === "All" &&
    searchQuery.trim().length === 0 &&
    !showAllInAllTab;

  const visibleProducts = isAllDefaultView
    ? filteredProducts.slice(0, INITIAL_ALL_COUNT)
    : filteredProducts;

  const remainingCount = filteredProducts.length - visibleProducts.length;

  const handleColorClick = (product: ProductItem, colorName: string) => {
    setSelectedColors((prev) => ({ ...prev, [product.id]: colorName }));
    if (cartMap[product.id]) {
      onUpdateColor(product.id, colorName);
    }
  };

  return (
    <section
      id="products"
      className="scroll-mt-20 border-b border-[#E6E1D8] bg-[#F8F6F2] py-12 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-3.5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 md:flex-row md:items-end">
          <ScrollTextReveal>
            <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#8C7A6B]">
              Store Collection
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-normal tracking-[-0.01em] text-[#141414] sm:mt-2 sm:text-5xl">
              Our Products
            </h2>
          </ScrollTextReveal>

          <ScrollTextReveal>
            <p className="max-w-md font-sans text-xs leading-relaxed text-[#8C7A6B] sm:text-sm">
              Pick your favorite color sample and tap “+ Add to Cart” to ask
              for prices or book a free home measurement.
            </p>
          </ScrollTextReveal>
        </div>

        {/* Sticky Filter Bar + Expanding Search Pill */}
        <div className="sticky top-16 z-30 -mx-3.5 mb-7 border-y border-[#E6E1D8] bg-[#F8F6F2]/95 px-3.5 py-2.5 backdrop-blur-md sm:top-20 sm:-mx-8 sm:mb-10 sm:px-8 sm:py-3 lg:-mx-12 lg:px-12">
          <div className="flex items-center justify-between gap-2.5 sm:gap-3">
            <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-0.5 sm:gap-2">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      onSelectCategory(category);
                      setShowAllInAllTab(false);
                    }}
                    className={`shrink-0 cursor-pointer rounded-full border px-3 py-1.5 font-sans text-[11px] transition-colors duration-200 sm:px-4 sm:py-2 sm:text-xs ${
                      isActive
                        ? "border-[#141414] bg-[#141414] text-[#F8F6F2]"
                        : "border-[#E6E1D8] bg-transparent text-[#141414] hover:border-[#8C7A6B]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative z-20 shrink-0">
              <ExpandingSearch value={searchQuery} onChange={setSearchQuery} />
            </div>
          </div>
        </div>

        {/* Product Grid: 2 Columns on Mobile, 3-4 Columns on Tablet/Desktop */}
        {visibleProducts.length === 0 ? (
          <div className="rounded-sm border border-[#E6E1D8] bg-white py-14 text-center">
            <p className="font-serif text-xl text-[#141414] sm:text-2xl">
              No matching products found for “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                onSelectCategory("All");
              }}
              className="mt-4 cursor-pointer font-sans text-xs uppercase tracking-[0.16em] text-[#8C7A6B] underline underline-offset-4 hover:text-[#141414]"
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-12 lg:grid-cols-3 xl:grid-cols-4">
            {visibleProducts.map((product, idx) => {
              const activeColor =
                selectedColors[product.id] ??
                cartMap[product.id] ??
                product.swatches[0].name;
              const isInCart = Boolean(cartMap[product.id]);

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min((idx % 4) * 0.04, 0.16),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col justify-between will-change-transform"
                >
                  <div>
                    {/* 4:5 Image Frame with subtle bottom gradient */}
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#E6E1D8]">
                      <img
                        src={product.image}
                        alt={product.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] will-change-transform"
                      />
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141414]/65 via-[#141414]/20 to-transparent sm:h-28"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-1 sm:bottom-3 sm:left-3 sm:right-3 sm:gap-2">
                        <span className="truncate rounded-full bg-[#F8F6F2]/92 px-2 py-0.5 font-sans text-[8px] font-medium uppercase tracking-[0.1em] text-[#141414] sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.14em]">
                          {product.tag}
                        </span>
                        <span className="hidden font-sans text-[10px] uppercase tracking-[0.14em] text-[#F8F6F2]/90 sm:inline">
                          {product.category}
                        </span>
                      </div>
                    </div>

                    {/* Product Title & Spec */}
                    <div className="mt-2.5 sm:mt-4">
                      <h3 className="line-clamp-2 font-serif text-base font-medium leading-snug text-[#141414] sm:text-xl">
                        {product.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 font-sans text-[11px] leading-relaxed text-[#8C7A6B] sm:text-xs">
                        {product.spec}
                      </p>
                    </div>
                  </div>

                  {/* Color Sample Dots + Add to Cart Toggle */}
                  <div className="mt-3 flex flex-col gap-2.5 border-t border-[#E6E1D8] pt-2.5 sm:mt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:pt-3.5">
                    <div
                      className="flex min-w-0 items-center gap-1.5"
                      role="group"
                      aria-label={`Color samples for ${product.title}`}
                    >
                      {product.swatches.map((swatch) => {
                        const selected = activeColor === swatch.name;
                        return (
                          <button
                            key={swatch.name}
                            type="button"
                            title={swatch.name}
                            aria-label={`Select ${swatch.name}`}
                            onClick={() =>
                              handleColorClick(product, swatch.name)
                            }
                            className={`h-4 w-4 shrink-0 cursor-pointer rounded-full border transition-transform duration-200 sm:h-5 sm:w-5 ${
                              selected
                                ? "scale-110 border-[#141414] ring-1 ring-[#141414] ring-offset-2 ring-offset-[#F8F6F2]"
                                : "border-[#8C7A6B]/40 hover:scale-105"
                            }`}
                            style={{ backgroundColor: swatch.hex }}
                          />
                        );
                      })}
                      <span className="ml-0.5 truncate font-sans text-[10px] text-[#8C7A6B] sm:ml-1 sm:text-[11px]">
                        {activeColor}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleCart(product, activeColor)}
                      className={`inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full border px-2.5 py-1.5 font-sans text-[11px] font-medium transition-colors duration-200 sm:w-auto sm:gap-1.5 sm:px-3 ${
                        isInCart
                          ? "border-[#1B5E20] bg-[#1B5E20] text-[#F8F6F2]"
                          : "border-[#141414]/25 bg-transparent text-[#141414] hover:border-[#141414]"
                      }`}
                    >
                      {isInCart ? (
                        <>
                          <span>Added</span>
                          <Check className="h-3 w-3" strokeWidth={2} />
                        </>
                      ) : (
                        <>
                          <Plus className="h-3 w-3" strokeWidth={1.75} />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Show More Button when in "All" tab */}
        {remainingCount > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllInAllTab(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#141414] bg-transparent px-6 py-3 font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#F8F6F2]"
            >
              <span>View {remainingCount} More Products</span>
              <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        )}

        {/* Footer Note under Grid */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E6E1D8] pt-8 text-center sm:mt-14 sm:flex-row sm:text-left">
          <p className="font-sans text-xs text-[#8C7A6B] sm:text-sm">
            Showing store highlights · Over 100+ designs &amp; live stock
            available in our WhatsApp Catalog.
          </p>
          <a
            href={WHATSAPP_CATALOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#1B5E20] underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            Open WhatsApp Catalog
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
