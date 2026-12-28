"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  X,
} from "lucide-react";
import type { BrowseMenuItem } from "@/lib/menu-item";

type DemoCheckoutProps = {
  item: BrowseMenuItem;
  deliveryDate?: string;
  address?: string;
  instructions?: string;
};

export function DemoCheckout({
  item,
  deliveryDate,
  address,
  instructions,
}: DemoCheckoutProps) {
  const [paid, setPaid] = useState(false);
  const price = Number(item.price).toFixed(2);

  return (
    <main className="demo-checkout-page">
      <section className="demo-checkout-backdrop" aria-label="Demo checkout">
        <div className="demo-checkout-card">
          <div className="demo-checkout-heading">
            <span className="demo-checkout-brand" aria-hidden="true">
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
              <h1>{paid ? "Demo order complete" : "Secure demo checkout"}</h1>
              <p>{paid ? "Your sample payment was accepted." : "No real card is charged."}</p>
            </div>
            <Link
              href="/browse-menu"
              className="demo-checkout-close"
              aria-label="Close checkout"
            >
              <X aria-hidden="true" />
            </Link>
          </div>

          {paid ? (
            <div className="demo-checkout-success" role="status">
              <CheckCircle2 aria-hidden="true" />
              <h2>Payment confirmed</h2>
              <p>
                This was a demo checkout. No payment was processed and no card
                details were collected.
              </p>
              <Link href="/browse-menu">Continue browsing</Link>
            </div>
          ) : (
            <>
              <div className="demo-payment-note">
                <ShieldCheck aria-hidden="true" />
                <div>
                  <strong>Demo payment</strong>
                  <span>No real card or money is used</span>
                </div>
                <b>TEST MODE</b>
              </div>

              <div className="demo-order-summary">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageUrl || "/file.svg"}
                  alt=""
                  aria-hidden="true"
                />
                <div>
                  <strong>{item.name}</strong>
                  <span>
                    {item.vendorName || "Local pizzeria"}
                    {deliveryDate ? ` · Delivery ${deliveryDate}` : ""}
                  </span>
                  {address ? <small>{address}</small> : null}
                  {instructions ? <small>Note: {instructions}</small> : null}
                </div>
                <b>${price}</b>
              </div>

              <div className="demo-card-preview">
                <span>DEMO CARD</span>
                <strong>•••• &nbsp; •••• &nbsp; •••• &nbsp; 4242</strong>
                <div>
                  <span>VISA</span>
                  <span>12/30</span>
                </div>
              </div>

              <p className="demo-checkout-description">
                This checkout is for demonstration only. No payment is processed
                and no card details are collected.
              </p>

              <button
                type="button"
                className="demo-pay-button"
                onClick={() => setPaid(true)}
              >
                Pay ${price}
                <ArrowRight aria-hidden="true" />
              </button>

              <Link
                href={`/browse-menu/${item.id}`}
                className="demo-back-link"
              >
                <ArrowLeft aria-hidden="true" />
                Back to order details
              </Link>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
