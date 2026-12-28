"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";

export function FavoriteCardDetails() {
  const router = useRouter();
  const [showToast, setShowToast] = useState(false);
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

    router.push("/browse-menu");
  }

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
