"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Check, Plus, ArrowUpRight } from "lucide-react";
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

  const handleColorClick = (product: ProductItem, colorName: string) => {
    setSelectedColors((prev) => ({ ...prev, [product.id]: colorName }));
    if (cartMap[product.id]) {
      onUpdateColor(product.id, colorName);
    }
  };

  return (
    <section
      id="products"
      className="scroll-mt-20 border-b border-[#E6E1D8] bg-[#F8F6F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Heading with ScrollTextReveal */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <ScrollTextReveal>
            <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#8C7A6B]">
              Store Collection
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-[-0.01em] text-[#141414] sm:text-5xl">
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
        <div className="sticky top-16 z-30 -mx-4 mb-10 border-y border-[#E6E1D8] bg-[#F8F6F2]/95 px-4 py-3 backdrop-blur-md sm:top-20 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
          <div className="flex items-center justify-between gap-3">
            <div className="no-scrollbar flex flex-1 items-center gap-2 overflow-x-auto py-0.5">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 font-sans text-xs transition-colors duration-200 ${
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

            <div className="shrink-0">
              <ExpandingSearch value={searchQuery} onChange={setSearchQuery} />
            </div>
          </div>
        </div>

        {/* Product Grid with Staggered Scroll Entrance */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-sm border border-[#E6E1D8] bg-white py-16 text-center">
            <p className="font-serif text-2xl text-[#141414]">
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
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, idx) => {
              const activeColor =
                selectedColors[product.id] ??
                cartMap[product.id] ??
                product.swatches[0].name;
              const isInCart = Boolean(cartMap[product.id]);

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: (idx % 4) * 0.06,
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
                        className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] will-change-transform"
                      />
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141414]/65 via-[#141414]/20 to-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#F8F6F2]/90 px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#141414]">
                          {product.tag}
                        </span>
                        <span className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#F8F6F2]/90">
                          {product.category}
                        </span>
                      </div>
                    </div>

                    {/* Product Title & Spec */}
                    <div className="mt-4">
                      <h3 className="font-serif text-xl font-medium text-[#141414]">
                        {product.title}
                      </h3>
                      <p className="mt-1 font-sans text-xs leading-relaxed text-[#8C7A6B]">
                        {product.spec}
                      </p>
                    </div>
                  </div>

                  {/* Color Sample Dots + Add to Cart Toggle */}
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#E6E1D8] pt-3.5">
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
                            className={`h-5 w-5 shrink-0 cursor-pointer rounded-full border transition-transform duration-200 ${
                              selected
                                ? "scale-110 border-[#141414] ring-1 ring-[#141414] ring-offset-2 ring-offset-[#F8F6F2]"
                                : "border-[#8C7A6B]/40 hover:scale-105"
                            }`}
                            style={{ backgroundColor: swatch.hex }}
                          />
                        );
                      })}
                      <span className="ml-1 truncate font-sans text-[11px] text-[#8C7A6B]">
                        {activeColor}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleCart(product, activeColor)}
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 font-sans text-[11px] font-medium transition-colors duration-200 ${
                        isInCart
                          ? "border-[#1B5E20] bg-[#1B5E20] text-[#F8F6F2]"
                          : "border-[#141414]/25 bg-transparent text-[#141414] hover:border-[#141414]"
                      }`}
                    >
                      {isInCart ? (
                        <>
                          <span>Added to Cart</span>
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

        {/* Footer Note under Grid */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#E6E1D8] pt-8 text-center sm:flex-row sm:text-left">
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
