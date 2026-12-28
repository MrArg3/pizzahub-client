"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { BrowseMenuItem } from "@/lib/menu-item";

export function FavoriteCardDetails({ item }: { item: BrowseMenuItem }) {
  const router = useRouter();
  const [showToast, setShowToast] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState("");
  const [address, setAddress] = useState("");
  const [instructions, setInstructions] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  async function handleClick() {
    try {
      const response = await fetch("/api/auth/me", { cache: "no-store" });
      const data = await response.json();
      const role = data.user?.role;

      if (role === "vendor" || role === "admin") {
        setShowToast(true);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => setShowToast(false), 4000);
        return;
      }
    } catch {
      // Customer and signed-out users can continue to browse menu details.
    }

    setDialogOpen(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (deliveryDate) params.set("date", deliveryDate);
    if (address) params.set("address", address);
    if (instructions) params.set("instructions", instructions);
    setDialogOpen(false);
    router.push(`/browse-menu/${item.id}/checkout?${params.toString()}`);
  }

  const price = Number(item.price).toFixed(2);

  return (
    <>
      <button
        type="button"
        className="favorite-pizza-details"
        onClick={handleClick}
      >
        View details
        <span aria-hidden="true">→</span>
      </button>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent
          className="favorite-detail-dialog"
          showCloseButton={false}
        >
          <DialogHeader className="sr-only">
            <DialogTitle>{item.name} details</DialogTitle>
            <DialogDescription>
              Review this menu item and enter delivery details.
            </DialogDescription>
          </DialogHeader>

          <div className="menu-detail-card-header">
            <span className="menu-detail-brand" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3 4.5 19.5 12 16.5l7.5 3L12 3Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <div>
              <p>Your next favorite</p>
              <span>Fresh from a local pizzeria</span>
            </div>
            <button
              type="button"
              className="menu-detail-close"
              aria-label="Close menu item details"
              onClick={() => setDialogOpen(false)}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <div className="menu-detail-layout">
            <div className="menu-detail-image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.imageUrl || "/file.svg"} alt={item.name} />
              <span>{item.category || "Local favorite"}</span>
            </div>

            <div className="menu-detail-content">
              <p className="menu-detail-eyebrow">
                {item.category || "Neighborhood favorite"}
              </p>
              <h1>{item.name}</h1>
              <div className="menu-detail-rating">
                <Star aria-hidden="true" />
                <strong>4.9</strong>
                <span>120+ local food notes</span>
              </div>
              <p className="menu-detail-description">
                {item.description || "A fresh local favorite made to order."}
              </p>

              <div className="menu-detail-facts">
                <span>
                  <MapPin aria-hidden="true" />
                  {item.location || "Neighborhood"}
                </span>
                <span>
                  <ShieldCheck aria-hidden="true" />
                  {item.vendorName || "Local pizzeria"}
                </span>
              </div>

              <div className="menu-detail-price">
                <strong>${price}</strong>
                <span>made fresh to order</span>
              </div>

              <form className="menu-detail-form" onSubmit={handleSubmit}>
                <label>
                  Delivery date
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(event) => setDeliveryDate(event.target.value)}
                    required
                  />
                </label>
                <label>
                  Delivery address
                  <input
                    type="text"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    placeholder="Street, apartment, city"
                    required
                  />
                </label>
                <label>
                  Special instructions
                  <textarea
                    value={instructions}
                    onChange={(event) => setInstructions(event.target.value)}
                    placeholder="Extra crispy, please..."
                    rows={3}
                  />
                </label>
                <button type="submit" className="menu-detail-place-order">
                  Place order · ${price}
                  <ArrowRight aria-hidden="true" />
                </button>
                <p>
                  <CheckCircle2 aria-hidden="true" />
                  This demo checkout does not charge a real card.
                </p>
              </form>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {showToast
        ? createPortal(
            <div
              className="favorite-detail-toast"
              role="status"
              aria-live="polite"
            >
              <span className="favorite-detail-toast-icon" aria-hidden="true">
                ✓
              </span>
              <strong>Ordering is available to customer accounts.</strong>
              <button
                type="button"
                aria-label="Close notification"
                onClick={() => setShowToast(false)}
              >
                ×
              </button>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
