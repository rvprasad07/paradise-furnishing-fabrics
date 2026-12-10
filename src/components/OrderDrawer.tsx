"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Trash2, X } from "lucide-react";
import {
  WHATSAPP_DIRECT_URL,
  type OrderPayload,
  type ProductItem,
} from "@/data/products";
import { KineticButton } from "./KineticButton";
import { StatusMark, type StatusMarkState } from "./StatusMark";

export interface CartEntry {
  product: ProductItem;
  selectedColor: string;
}

interface OrderDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartEntry[];
  onRemoveItem: (productId: string) => void;
  onClearAll: () => void;
}

export function OrderDrawer({
  open,
  onClose,
  items,
  onRemoveItem,
  onClearAll,
}: OrderDrawerProps) {
  const [customerName, setCustomerName] = useState("");
  const [preferredBranch, setPreferredBranch] = useState<
    OrderPayload["preferredBranch"]
  >("Book Onsite Home Visit");
  const [notes, setNotes] = useState("");
  const [submitState, setSubmitState] = useState<StatusMarkState>("pending");
  const [lastPayload, setLastPayload] = useState<OrderPayload | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setSubmitState("running");

    const payload: OrderPayload = {
      customerName: customerName.trim() || "Valued Customer",
      preferredBranch,
      notes: notes.trim(),
      items: items.map((entry) => ({
        id: entry.product.id,
        title: entry.product.title,
        category: entry.product.category,
        swatch: entry.selectedColor,
      })),
      timestamp: new Date().toISOString(),
    };

    setLastPayload(payload);

    const lines = [
      `Hello Paradise Furnishing Fabrics!`,
      `I would like to confirm the price and order these items from my Cart:`,
      ``,
      ...payload.items.map(
        (item, idx) =>
          `${idx + 1}. *${item.title}* (${item.category}) — Color: _${item.swatch}_`
      ),
      ``,
      `*Customer:* ${payload.customerName}`,
      `*Preference:* ${payload.preferredBranch}`,
      payload.notes ? `*Notes:* ${payload.notes}` : null,
      ``,
      `Please share availability, pricing, and next steps.`,
    ].filter((line): line is string => line !== null);

    const whatsappUrl = `${WHATSAPP_DIRECT_URL}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.setTimeout(() => {
      setSubmitState("done");
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      window.setTimeout(() => {
        setSubmitState("pending");
      }, 2400);
    }, 650);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#141414]/45 backdrop-blur-[2px]"
          />

          {/* Slide-Over Panel (GPU translate3d) */}
          <motion.aside
            key="drawer-panel"
            initial={{ transform: "translate3d(100%, 0, 0)" }}
            animate={{ transform: "translate3d(0%, 0, 0)" }}
            exit={{ transform: "translate3d(100%, 0, 0)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[#E6E1D8] bg-[#F8F6F2] shadow-2xl will-change-transform"
            aria-label="Your Cart Drawer"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E6E1D8] px-6 py-5">
              <div>
                <h2 className="font-serif text-2xl font-normal text-[#141414]">
                  Your Cart ({items.length})
                </h2>
                <p className="mt-1 font-sans text-xs text-[#8C7A6B]">
                  Send your selected items directly to our WhatsApp to confirm
                  price &amp; order.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart drawer"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E6E1D8] text-[#141414] transition-colors hover:border-[#8C7A6B]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <p className="font-serif text-xl text-[#141414]">
                    Your Cart is currently empty.
                  </p>
                  <p className="mt-2 max-w-xs font-sans text-xs leading-relaxed text-[#8C7A6B]">
                    Browse Our Products and tap “+ Add to Cart” on any curtain,
                    blind, sofa fabric, or wallpaper to order on WhatsApp.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#8C7A6B]">
                      Selected Items
                    </span>
                    <button
                      type="button"
                      onClick={onClearAll}
                      className="cursor-pointer font-sans text-[11px] text-[#8C7A6B] underline underline-offset-4 hover:text-[#141414]"
                    >
                      Clear Cart
                    </button>
                  </div>

                  <ul className="divide-y divide-[#E6E1D8] border-y border-[#E6E1D8]">
                    {items.map(({ product, selectedColor }) => (
                      <li
                        key={product.id}
                        className="flex items-center gap-3.5 py-3.5"
                      >
                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-16 w-14 shrink-0 rounded-sm bg-[#E6E1D8] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-base font-medium text-[#141414]">
                            {product.title}
                          </p>
                          <p className="mt-0.5 font-sans text-[11px] text-[#8C7A6B]">
                            {product.category} · Color: {selectedColor}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          aria-label={`Remove ${product.title}`}
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#8C7A6B] transition-colors hover:bg-[#E6E1D8]/50 hover:text-[#141414]"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                      </li>
                    ))}
                  </ul>

                  {/* Order Form */}
                  <form
                    id="paradise-order-form"
                    onSubmit={handleSubmit}
                    className="space-y-4 pt-2"
                  >
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block font-sans text-[11px] uppercase tracking-[0.16em] text-[#8C7A6B]"
                      >
                        Your Name
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g., Karthikeya Sharma"
                        className="mt-1.5 w-full rounded-sm border border-[#E6E1D8] bg-white px-3.5 py-2.5 font-sans text-sm text-[#141414] placeholder:text-[#8C7A6B]/60 focus:border-[#8C7A6B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="preferred-branch"
                        className="block font-sans text-[11px] uppercase tracking-[0.16em] text-[#8C7A6B]"
                      >
                        Preferred Store / Home Visit
                      </label>
                      <select
                        id="preferred-branch"
                        value={preferredBranch}
                        onChange={(e) =>
                          setPreferredBranch(
                            e.target.value as OrderPayload["preferredBranch"]
                          )
                        }
                        className="mt-1.5 w-full rounded-sm border border-[#E6E1D8] bg-white px-3.5 py-2.5 font-sans text-sm text-[#141414] focus:border-[#8C7A6B] focus:outline-none"
                      >
                        <option value="Book Onsite Home Visit">
                          Book Free Home Measurement Visit
                        </option>
                        <option value="Governorpet (Flagship)">
                          Governorpet Store (Mon–Sat)
                        </option>
                        <option value="Patamata (Open Sundays)">
                          Patamata Store (Open Sundays)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="order-notes"
                        className="block font-sans text-[11px] uppercase tracking-[0.16em] text-[#8C7A6B]"
                      >
                        Room / Window Notes (Optional)
                      </label>
                      <textarea
                        id="order-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g., 2 living room windows, 3-seater sofa cover"
                        className="mt-1.5 w-full rounded-sm border border-[#E6E1D8] bg-white px-3.5 py-2.5 font-sans text-sm text-[#141414] placeholder:text-[#8C7A6B]/60 focus:border-[#8C7A6B] focus:outline-none"
                      />
                    </div>
                  </form>

                  {lastPayload && submitState === "done" && (
                    <p className="font-sans text-[11px] text-[#1B5E20]">
                      Order prepared for {lastPayload.items.length} item(s). If
                      WhatsApp did not open automatically, please allow pop-ups.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Footer CTA */}
            {items.length > 0 && (
              <div className="border-t border-[#E6E1D8] bg-[#F8F6F2] px-6 py-4">
                <div className="mb-3 flex items-center justify-between">
                  <StatusMark
                    status={submitState}
                    doneColor="#1B5E20"
                    strike={false}
                    label={
                      submitState === "running"
                        ? "Preparing your order..."
                        : submitState === "done"
                        ? "Opening WhatsApp..."
                        : "Ready to send to WhatsApp"
                    }
                  />
                </div>
                <KineticButton
                  type="submit"
                  variant="emerald"
                  onClick={() => {
                    const form = document.getElementById(
                      "paradise-order-form"
                    ) as HTMLFormElement | null;
                    form?.requestSubmit();
                  }}
                  className="w-full justify-between"
                >
                  Place Order on WhatsApp
                </KineticButton>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
