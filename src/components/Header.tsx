"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag, MessageCircle, Menu, X } from "lucide-react";
import { WHATSAPP_DIRECT_URL } from "@/data/products";

interface HeaderProps {
  cartCount: number;
  onOpenDrawer: () => void;
}

const NAV_LINKS = [
  { label: "Categories", href: "#categories" },
  { label: "Products", href: "#products" },
  { label: "Size Calculator", href: "#calculator" },
  { label: "Our Stores", href: "#stores" },
  { label: "Bulk Orders", href: "#bulk-orders" },
];

export function Header({ cartCount, onOpenDrawer }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const homeVisitHref = `${WHATSAPP_DIRECT_URL}?text=${encodeURIComponent(
    "Hello Paradise Furnishing Fabrics, I would like to book a free home measurement visit in Vijayawada."
  )}`;

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileMenuOpen
          ? "border-b border-[#E6E1D8] bg-[#F8F6F2]/96 backdrop-blur-md"
          : "border-b border-[#E6E1D8]/40 bg-[#F8F6F2]/85 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3.5 sm:h-20 sm:px-8 lg:px-12">
        {/* Left: Circular Logo + Brand Name & Est. 1993 */}
        <a
          href="#"
          className="group flex min-w-0 items-center gap-2.5 focus:outline-none sm:gap-3"
          aria-label="Paradise Furnishing Fabrics Home"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#E6E1D8] bg-[#F8F6F2] shadow-xs sm:h-11 sm:w-11">
            <img
              src="/logo.png"
              alt="Paradise Furnishing Fabrics"
              className="h-full w-full scale-[1.18] object-cover"
            />
          </span>

          <div className="flex min-w-0 flex-col leading-tight">
            <span className="truncate font-serif text-sm font-medium tracking-[-0.01em] text-[#141414] sm:text-lg">
              Paradise Furnishing Fabrics
            </span>
            <span className="truncate font-sans text-[9px] uppercase tracking-[0.16em] text-[#8C7A6B] sm:text-[10px] sm:tracking-[0.2em]">
              Est. 1993 · Vijayawada
            </span>
          </div>
        </a>

        {/* Center: Clean Nav Links (Desktop) */}
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#141414]/80 transition-colors duration-200 hover:text-[#141414]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Cart Counter + Book Home Visit + Mobile Menu Button */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={`Open cart (${cartCount} items)`}
            className="relative inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E6E1D8] bg-[#F8F6F2] px-2.5 py-1.5 font-sans text-xs font-medium text-[#141414] transition-colors hover:border-[#8C7A6B] sm:gap-2 sm:px-3.5 sm:py-2"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-[#8C7A6B]" strokeWidth={1.5} />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#141414] px-1.5 text-[10px] font-semibold text-[#F8F6F2]">
              {cartCount}
            </span>
          </button>

          <a
            href={homeVisitHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-[#1B5E20] px-4 py-2 font-sans text-xs font-medium text-[#F8F6F2] transition-opacity hover:opacity-90 sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Book Home Visit</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E6E1D8] bg-[#F8F6F2] text-[#141414] xl:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Slide-Down Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile Navigation"
            className="border-t border-[#E6E1D8] bg-[#F8F6F2] px-4 py-4 shadow-md xl:hidden"
          >
            <div className="flex flex-col divide-y divide-[#E6E1D8]">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  className="cursor-pointer py-3 text-left font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#141414]"
                >
                  {link.label}
                </button>
              ))}
            </div>
            <div className="mt-4 pt-2 sm:hidden">
              <a
                href={homeVisitHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1B5E20] px-4 py-3 font-sans text-xs font-medium text-[#F8F6F2]"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
                Book Free Home Visit
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
