"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Award,
  CalendarCheck,
  Check,
  Instagram,
  Layers,
  MessageCircle,
  Star,
  ArrowUpRight,
} from "lucide-react";
import {
  FLOWING_COLLECTIONS,
  GOOGLE_PROFILE_URL,
  HERO_IMAGE,
  INSTAGRAM_URL,
  PRODUCTS,
  SHOP_THE_LOOK_IMAGE,
  SHOP_THE_LOOK_ITEMS,
  SHOWROOMS,
  VERIFIED_REVIEWS,
  WHATSAPP_CATALOG_URL,
  WHATSAPP_DIRECT_URL,
  type CategoryFilter,
  type ProductItem,
} from "@/data/products";
import { Preloader } from "@/components/Preloader";
import { Header } from "@/components/Header";
import { KineticButton } from "@/components/KineticButton";
import { FlowingMenu } from "@/components/FlowingMenu";
import { LookbookSection } from "@/components/LookbookSection";
import { SizeEstimator } from "@/components/SizeEstimator";
import { StatusMark } from "@/components/StatusMark";
import { ShowroomsSwitcher } from "@/components/ShowroomsSwitcher";
import { GlassSurface } from "@/components/GlassSurface";
import { OrderDrawer, type CartEntry } from "@/components/OrderDrawer";
import { ScrollTextReveal } from "@/components/ScrollTextReveal";

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [cartMap, setCartMap] = useState<Record<string, string>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroParallaxY = useTransform(heroScroll, [0, 1], ["-6%", "6%"]);
  const heroScale = useTransform(heroScroll, [0, 1], [1.06, 1.0]);

  const roomRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: roomScroll } = useScroll({
    target: roomRef,
    offset: ["start end", "end start"],
  });
  const roomParallaxY = useTransform(roomScroll, [0, 1], ["-6%", "6%"]);
  const roomScale = useTransform(roomScroll, [0, 1], [1.06, 1.0]);

  // Weighted zero-lag smooth scroll via Lenis on desktop only; native touch momentum on mobile
  useEffect(() => {
    const isTouchOrSmall =
      window.innerWidth < 768 ||
      window.matchMedia("(pointer: coarse)").matches;
    if (isTouchOrSmall) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const cartEntries: CartEntry[] = useMemo(() => {
    return Object.entries(cartMap)
      .map(([id, selectedColor]) => {
        const product = PRODUCTS.find((p) => p.id === id);
        if (!product) return null;
        return { product, selectedColor };
      })
      .filter((entry): entry is CartEntry => entry !== null);
  }, [cartMap]);

  const cartCount = cartEntries.length;

  const handleToggleCart = (product: ProductItem, colorName: string) => {
    setCartMap((prev) => {
      const next = { ...prev };
      if (next[product.id]) {
        delete next[product.id];
      } else {
        next[product.id] = colorName;
      }
      return next;
    });
  };

  const handleUpdateColor = (productId: string, colorName: string) => {
    setCartMap((prev) => ({
      ...prev,
      [productId]: colorName,
    }));
  };

  const handleRemoveFromCart = (productId: string) => {
    setCartMap((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  };

  const handleClearCart = () => {
    setCartMap({});
  };

  const handleFlowingSelect = (category: CategoryFilter) => {
    setActiveCategory(category);
    const el = document.getElementById("products");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const allLookItemsInCart = SHOP_THE_LOOK_ITEMS.every((item) =>
    Boolean(cartMap[item.id])
  );

  const handleAddFullRoomToCart = () => {
    setCartMap((prev) => {
      const next = { ...prev };
      SHOP_THE_LOOK_ITEMS.forEach((item) => {
        if (!next[item.id]) {
          next[item.id] = item.swatches[0].name;
        }
      });
      return next;
    });
  };

  const homeVisitUrl = `${WHATSAPP_DIRECT_URL}?text=${encodeURIComponent(
    "Hello Paradise Furnishing Fabrics! I would like to book a free home measurement visit in Vijayawada."
  )}`;

  const bulkOrdersUrl = `${WHATSAPP_DIRECT_URL}?text=${encodeURIComponent(
    "Hello Paradise Furnishing Fabrics! I am inquiring about wholesale / bulk rates for a hotel, office, or interior project."
  )}`;

  return (
    <div className="min-h-screen bg-[#F8F6F2] text-[#141414]">
      {/* 00. Branded Circular Logo Entry Preloader */}
      <Preloader />

      {/* 01. Minimal Sticky Header */}
      <Header
        cartCount={cartCount}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main>
        {/* 02. Editorial Hero */}
        <section
          ref={heroRef}
          className="relative flex min-h-[92vh] items-end overflow-hidden pt-20 sm:min-h-[96vh]"
        >
          {/* Full-Bleed Room Visual with GPU Parallax on Desktop */}
          <motion.div
            style={isDesktop ? { y: heroParallaxY, scale: heroScale } : undefined}
            className="pointer-events-none absolute inset-0 -top-[6%] h-[112%] w-full will-change-transform"
          >
            <img
              src={HERO_IMAGE}
              alt="Sunlit living room with custom floor-to-ceiling curtains"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </motion.div>

          {/* Refined Dark Scrim for 100% Legibility */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/88 via-[#141414]/45 to-[#141414]/20"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-10 pt-24 sm:px-8 sm:pb-14 lg:px-12">
            <ScrollTextReveal className="max-w-3xl">
              <p className="mb-4 font-sans text-[11px] uppercase tracking-[0.24em] text-[#E6E1D8]">
                Vijayawada’s Trusted Home Textile Store
              </p>

              <h1 className="font-serif text-4xl font-normal leading-[1.05] tracking-[-0.015em] text-[#F8F6F2] sm:text-6xl lg:text-[4.5rem]">
                Best Curtains &amp; Home Fabrics in Vijayawada Since 1993.
              </h1>

              <p className="mt-5 max-w-2xl font-sans text-sm leading-relaxed text-[#F8F6F2]/88 sm:text-base">
                Custom-stitched curtains, sofa fabrics, blinds, wallpapers, and
                carpets. Free home measurement and same-day delivery across
                Vijayawada.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <KineticButton href="#products" variant="light">
                  View Products
                </KineticButton>

                <a
                  href={homeVisitUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F8F6F2]/40 bg-[#141414]/40 px-5 py-3 font-sans text-xs font-medium tracking-[0.04em] text-[#F8F6F2] backdrop-blur-sm transition-colors hover:border-[#F8F6F2] hover:bg-[#141414]/70"
                >
                  <CalendarCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Book Free Home Visit
                </a>
              </div>
            </ScrollTextReveal>

            {/* Bottom Trust Strip */}
            <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[#F8F6F2]/20 pt-6 sm:grid-cols-4">
              {[
                "33+ Years Trusted",
                "4.8★ (1,900+ Google Reviews)",
                "Welspun & Spaces Available",
                "Same-Day Delivery",
              ].map((item) => (
                <p
                  key={item}
                  className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#F8F6F2]/85"
                >
                  {item}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* 03. Shop by Category — FlowingMenu Dark Band with Clip-Path Wipe */}
        <motion.section
          id="categories"
          initial={{ clipPath: "inset(4% 0% 4% 0%)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="scroll-mt-20 bg-[#141414] py-16 text-[#F8F6F2] sm:py-24"
        >
          <div className="mx-auto mb-10 max-w-[1440px] px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <ScrollTextReveal>
                <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#8C7A6B]">
                  All Categories
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal tracking-[-0.01em] text-[#F8F6F2] sm:text-5xl">
                  Shop by Category
                </h2>
              </ScrollTextReveal>

              <ScrollTextReveal>
                <p className="max-w-md font-sans text-xs leading-relaxed text-[#F8F6F2]/65 sm:text-sm">
                  Hover to preview store photos or tap any category to view our
                  products below.
                </p>
              </ScrollTextReveal>
            </div>
          </div>

          <FlowingMenu
            items={FLOWING_COLLECTIONS}
            onSelectCategory={handleFlowingSelect}
            align="left"
            showIndex
            showArrow
            dimInactive
            imageShape="rounded"
          />
        </motion.section>

        {/* 04. Our Products + Expanding Search Pill */}
        <LookbookSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          cartMap={cartMap}
          onToggleCart={handleToggleCart}
          onUpdateColor={handleUpdateColor}
        />

        {/* 05. "Shop the Look" Room Feature with Parallax Image */}
        <section className="border-b border-[#E6E1D8] bg-[#F8F6F2] py-16 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left Sunlit Room Image with GPU Parallax on Desktop */}
              <div
                ref={roomRef}
                className="relative overflow-hidden rounded-sm bg-[#E6E1D8] lg:col-span-7"
              >
                <div className="aspect-[16/11] w-full overflow-hidden">
                  <motion.img
                    style={isDesktop ? { y: roomParallaxY, scale: roomScale } : undefined}
                    src={SHOP_THE_LOOK_IMAGE}
                    alt="Sunlit living room with blackout curtains, sofa fabric, and area carpet"
                    loading="lazy"
                    decoding="async"
                    className="h-[112%] w-full object-cover will-change-transform"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141414]/70 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#E6E1D8]">
                      Shop the Look · Complete Living Room
                    </p>
                    <p className="mt-1 font-serif text-2xl text-[#F8F6F2] sm:text-3xl">
                      The Sunlit Living Room Set
                    </p>
                  </div>
                </div>
              </div>

              {/* Right 3 Linked Store Items */}
              <div className="space-y-6 lg:col-span-5">
                <ScrollTextReveal>
                  <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#8C7A6B]">
                    Matching Room Combo
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-normal text-[#141414] sm:text-4xl">
                    Curtains, Sofa Fabric &amp; Carpet
                  </h2>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#8C7A6B] sm:text-sm">
                    Match our store’s blackout curtains, soft sofa fabric, and
                    wool area carpet together in one easy order.
                  </p>
                </ScrollTextReveal>

                <div className="divide-y divide-[#E6E1D8] border-y border-[#E6E1D8]">
                  {SHOP_THE_LOOK_ITEMS.map((item) => {
                    const isAdded = Boolean(cartMap[item.id]);
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-4 py-3.5"
                      >
                        <div className="flex items-center gap-3.5">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-14 w-12 shrink-0 rounded-sm bg-[#E6E1D8] object-cover"
                          />
                          <div>
                            <p className="font-serif text-base font-medium text-[#141414]">
                              {item.title}
                            </p>
                            <p className="font-sans text-[11px] text-[#8C7A6B]">
                              {item.category} · {item.swatches[0].name}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleToggleCart(item, item.swatches[0].name)
                          }
                          className={`cursor-pointer rounded-full border px-3 py-1 font-sans text-[11px] transition-colors ${
                            isAdded
                              ? "border-[#1B5E20] bg-[#1B5E20] text-[#F8F6F2]"
                              : "border-[#E6E1D8] text-[#141414] hover:border-[#8C7A6B]"
                          }`}
                        >
                          {isAdded ? "Added ✓" : "+ Add"}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={handleAddFullRoomToCart}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 font-sans text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                      allLookItemsInCart
                        ? "bg-[#1B5E20] text-[#F8F6F2]"
                        : "bg-[#141414] text-[#F8F6F2] hover:bg-[#141414]/90"
                    }`}
                  >
                    {allLookItemsInCart ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={2} />
                        Full Room Added to Cart
                      </>
                    ) : (
                      <>
                        <Layers className="h-3.5 w-3.5" strokeWidth={1.5} />
                        Add Full Room to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06. Interactive Curtain & Blind Size Calculator */}
        <section
          id="calculator"
          className="scroll-mt-20 border-b border-[#E6E1D8] bg-[#F8F6F2] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
            <SizeEstimator />
          </div>
        </section>

        {/* 07. 3-Step Custom Tailoring Process + <StatusMark /> */}
        <section className="border-b border-[#E6E1D8] bg-[#F8F6F2] py-16 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
            <ScrollTextReveal className="mb-12 max-w-2xl">
              <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#8C7A6B]">
                How It Works
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#141414] sm:text-5xl">
                Easy 3-Step Order &amp; Home Fitting
              </h2>
            </ScrollTextReveal>

            <div className="grid gap-6 md:grid-cols-3">
              {/* Step 01 — Dynamic StatusMark */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-sm border border-[#E6E1D8] bg-white p-7 will-change-transform"
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans text-xs tracking-[0.2em] text-[#8C7A6B]">
                    01
                  </span>
                  <StatusMark
                    status={cartCount > 0 ? "done" : "pending"}
                    doneColor="#1B5E20"
                    strike={false}
                    label={
                      cartCount > 0 ? `${cartCount} in Cart` : "Start Cart"
                    }
                  />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-normal text-[#141414]">
                  Pick Your Designs
                </h3>
                <p className="mt-2.5 font-sans text-xs leading-relaxed text-[#8C7A6B] sm:text-sm">
                  Add your favorite items to the Cart and send them to us on
                  WhatsApp in one tap.
                </p>
              </motion.div>

              {/* Step 02 */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-sm border border-[#E6E1D8] bg-white p-7 will-change-transform"
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans text-xs tracking-[0.2em] text-[#8C7A6B]">
                    02
                  </span>
                  <StatusMark
                    status="pending"
                    doneColor="#1B5E20"
                    strike={false}
                    label="Free Visit"
                  />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-normal text-[#141414]">
                  Free Home Measurement
                </h3>
                <p className="mt-2.5 font-sans text-xs leading-relaxed text-[#8C7A6B] sm:text-sm">
                  Our team visits your home with fabric samples to take exact
                  window and sofa measurements.
                </p>
              </motion.div>

              {/* Step 03 */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-sm border border-[#E6E1D8] bg-white p-7 will-change-transform"
              >
                <div className="flex items-center justify-between">
                  <span className="font-sans text-xs tracking-[0.2em] text-[#8C7A6B]">
                    03
                  </span>
                  <StatusMark
                    status="pending"
                    doneColor="#1B5E20"
                    strike={false}
                    label="Fast Delivery"
                  />
                </div>
                <h3 className="mt-6 font-serif text-2xl font-normal text-[#141414]">
                  Stitching &amp; Same-Day Delivery
                </h3>
                <p className="mt-2.5 font-sans text-xs leading-relaxed text-[#8C7A6B] sm:text-sm">
                  Ready-to-hang delivery and fitting for curtains, blinds, and
                  custom sofa covers.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 08. Authorized Brands & Verified Reviews */}
        <section className="border-b border-[#E6E1D8] bg-[#F8F6F2] py-16 sm:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
            {/* Monochrome Authorized Brands Strip */}
            <div className="mb-16 rounded-sm border border-[#E6E1D8] bg-white px-6 py-8 sm:px-10">
              <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                <div className="text-center md:text-left">
                  <p className="font-sans text-[11px] uppercase tracking-[0.22em] text-[#8C7A6B]">
                    Authorized Dealer
                  </p>
                  <div className="mt-1.5 inline-flex items-center gap-2 font-sans text-xs text-[#141414]">
                    <Award
                      className="h-4 w-4 text-[#8C7A6B]"
                      strokeWidth={1.5}
                    />
                    <span>
                      Bombay Dyeing Outstanding Sales Performance Award Winner
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
                  <span className="font-serif text-2xl tracking-[0.14em] text-[#141414] uppercase">
                    Welspun
                  </span>
                  <span className="font-serif text-2xl tracking-[0.14em] text-[#141414] uppercase">
                    Spaces
                  </span>
                  <span className="font-serif text-2xl tracking-[0.12em] text-[#141414] uppercase">
                    Bombay Dyeing
                  </span>
                </div>
              </div>
            </div>

            {/* Verified Reviews */}
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <ScrollTextReveal>
                <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#8C7A6B]">
                  4.8★ Google Rating · 1,900+ Reviews
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal text-[#141414] sm:text-5xl">
                  Trusted by Vijayawada Families
                </h2>
              </ScrollTextReveal>
              <a
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#141414] underline underline-offset-4 hover:text-[#8C7A6B]"
              >
                Read Google Reviews
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {VERIFIED_REVIEWS.map((review) => (
                <blockquote
                  key={review.id}
                  className="flex flex-col justify-between rounded-sm border border-[#E6E1D8] bg-white p-7"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#8C7A6B]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-[#8C7A6B] text-[#8C7A6B]"
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>
                    <p className="mt-4 font-serif text-lg leading-relaxed text-[#141414]">
                      “{review.quote}”
                    </p>
                  </div>

                  <footer className="mt-6 border-t border-[#E6E1D8] pt-4">
                    <p className="font-sans text-xs font-semibold text-[#141414]">
                      {review.author}
                    </p>
                    <p className="font-sans text-[11px] text-[#8C7A6B]">
                      {review.location}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* 09. Dual Showrooms Switcher */}
        <section
          id="stores"
          className="scroll-mt-20 bg-[#F8F6F2] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
            <ScrollTextReveal className="mb-10 max-w-2xl">
              <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#8C7A6B]">
                Two Vijayawada Locations
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal text-[#141414] sm:text-5xl">
                Visit Our Two Vijayawada Stores
              </h2>
            </ScrollTextReveal>

            <ShowroomsSwitcher />
          </div>
        </section>

        {/* 10. Bulk & Wholesale Orders Banner with Clip-Path Wipe */}
        <motion.section
          id="bulk-orders"
          initial={{ clipPath: "inset(6% 0% 6% 0%)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="scroll-mt-20 bg-[#141414] py-16 text-[#F8F6F2] sm:py-20"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 sm:px-8 md:flex-row md:items-center lg:px-12">
            <ScrollTextReveal className="max-w-2xl">
              <p className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#8C7A6B]">
                Bulk &amp; Wholesale Orders
              </p>
              <h2 className="mt-2 font-serif text-3xl font-normal leading-snug text-[#F8F6F2] sm:text-4xl">
                Need Curtains or Fabrics for Hotels, Offices, or Interior
                Projects? Contact Us for Wholesale Rates.
              </h2>
            </ScrollTextReveal>

            <KineticButton
              href={bulkOrdersUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="light"
            >
              Get Bulk Prices
            </KineticButton>
          </div>
        </motion.section>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#F8F6F2]/10 bg-[#141414] pb-24 pt-14 text-[#F8F6F2] md:py-14">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#F8F6F2]/30 bg-[#F8F6F2]">
                  <img
                    src="/logo.png"
                    alt="Paradise Furnishing Fabrics"
                    className="h-full w-full scale-[1.18] object-cover"
                  />
                </span>
                <div>
                  <p className="font-serif text-lg font-medium text-[#F8F6F2]">
                    Paradise Furnishing Fabrics
                  </p>
                  <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8C7A6B]">
                    Est. 1993 · Vijayawada
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-xs font-sans text-xs leading-relaxed text-[#F8F6F2]/65">
                Custom-stitched curtains, sofa fabrics, blinds, wallpapers,
                carpets, and Welspun &amp; Spaces bed linens across two
                Vijayawada stores.
              </p>
            </div>

            <div className="space-y-2 md:col-span-3">
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8C7A6B]">
                Governorpet Flagship
              </p>
              <p className="font-sans text-xs leading-relaxed text-[#F8F6F2]/80">
                {SHOWROOMS[0].address}
              </p>
              <p className="font-sans text-[11px] text-[#F8F6F2]/55">
                {SHOWROOMS[0].hours}
              </p>
            </div>

            <div className="space-y-2 md:col-span-3">
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8C7A6B]">
                Patamata Branch
              </p>
              <p className="font-sans text-xs leading-relaxed text-[#F8F6F2]/80">
                {SHOWROOMS[1].address}
              </p>
              <p className="font-sans text-[11px] text-[#81C784]">
                {SHOWROOMS[1].sundayNote}
              </p>
            </div>

            <div className="flex flex-col gap-3 md:col-span-2">
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#8C7A6B]">
                Connect
              </p>
              <a
                href={WHATSAPP_CATALOG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-xs text-[#F8F6F2]/85 hover:text-[#F8F6F2]"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                WhatsApp Catalog
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-sans text-xs text-[#F8F6F2]/85 hover:text-[#F8F6F2]"
              >
                <Instagram className="h-3.5 w-3.5" strokeWidth={1.5} />
                Instagram
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#F8F6F2]/10 pt-6 text-center sm:flex-row sm:text-left">
            <p className="font-sans text-[11px] text-[#F8F6F2]/50">
              © {new Date().getFullYear()} Paradise Furnishing Fabrics,
              Vijayawada. All rights reserved.
            </p>
            <p className="font-sans text-[11px] text-[#F8F6F2]/50">
              Credit &amp; Debit Cards Accepted · Free Home Measurement ·
              Same-Day Delivery
            </p>
          </div>
        </div>
      </footer>

      {/* Global: Single Floating <GlassSurface /> Cart Pill */}
      <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2">
        <GlassSurface
          width={310}
          height={56}
          borderRadius={28}
          distortionScale={-110}
          redOffset={0}
          greenOffset={3}
          blueOffset={6}
          refraction
          onClick={() => setDrawerOpen(true)}
        >
          <span className="font-sans text-xs font-medium tracking-[0.06em] text-[#F8F6F2]">
            Cart ({cartCount}) · Order on WhatsApp →
          </span>
        </GlassSurface>
      </div>

      {/* Slide-Over Cart / Order Drawer */}
      <OrderDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={cartEntries}
        onRemoveItem={handleRemoveFromCart}
        onClearAll={handleClearCart}
      />
    </div>
  );
}
