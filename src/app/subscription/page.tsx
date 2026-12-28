"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  Crown,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
  Sparkles,
  UtensilsCrossed,
  UsersRound,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type SubscriptionUser = {
  name: string;
  role: "user" | "vendor";
  premium?: boolean;
};

export default function SubscriptionPage() {
  const [user, setUser] = useState<SubscriptionUser | null>(null);
  const [message, setMessage] = useState("");
  const [isCheckoutPending, setIsCheckoutPending] = useState(false);

  useEffect(() => {
    fetch("/api/auth/profile")
      .then((response) => response.json())
      .then((data) => {
        if (!data.user) {
          window.location.href = "/sign-in";
          return;
        }
        if (data.user.role !== "vendor") {
          window.location.href = "/dashboard";
          return;
        }
        setUser(data.user);
      })
      .catch(() => setMessage("Unable to load your subscription."));
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", {
      method: "POST",
      cache: "no-store",
    });
    window.dispatchEvent(new Event("pizzahub-auth-change"));
    window.location.href = "/sign-in";
  }

  async function handleCheckout() {
    setMessage("");
    setIsCheckoutPending(true);

    try {
      const response = await fetch("/api/stripe/create-checkout-session", {
        method: "POST",
        cache: "no-store",
      });
      const data = await response.json();

      if (!response.ok || typeof data.url !== "string") {
        throw new Error(data.error || "Unable to start Checkout.");
      }

      window.location.assign(data.url);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Unable to start Checkout.",
      );
      setIsCheckoutPending(false);
    }
  }

  const displayName = user?.name || "Pizza Chef";
  const initials =
    displayName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "PC";
  const isPremium = user?.premium === true;

  return (
    <main className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <div className="dashboard-profile">
          <Avatar size="lg" className="dashboard-profile-avatar">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <strong>{displayName}</strong>
            <span>Vendor account</span>
          </div>
        </div>

        <Separator className="dashboard-divider" />

        <nav className="dashboard-nav" aria-label="Pizzeria navigation">
          <p className="dashboard-nav-label">Workspace</p>
          <Link className="dashboard-nav-item" href="/dashboard">
            <LayoutDashboard aria-hidden="true" />
            <span>Overview</span>
          </Link>
          <Link className="dashboard-nav-item" href="/my-menu">
            <UtensilsCrossed aria-hidden="true" />
            <span>My menu items</span>
          </Link>
          <Link className="dashboard-nav-item" href="/add-menu-item">
            <Plus aria-hidden="true" />
            <span>Add menu item</span>
          </Link>
          <Link className="dashboard-nav-item" href="/customer-orders">
            <UsersRound aria-hidden="true" />
            <span>Customer orders</span>
          </Link>
          <Link className="dashboard-nav-item active" href="/subscription">
            <Crown aria-hidden="true" />
            <span>Subscription</span>
          </Link>
        </nav>

        <div className="dashboard-sidebar-bottom">
          <div className="dashboard-promo">
            <span className="dashboard-promo-icon">
              <Sparkles aria-hidden="true" />
            </span>
            <strong>Grow beyond the block.</strong>
            <p>A bigger spotlight is waiting for your pizzeria.</p>
          </div>
          <Link className="dashboard-nav-item" href="/profile">
            <Settings aria-hidden="true" />
            <span>Profile settings</span>
          </Link>
          <button className="dashboard-sign-out" type="button" onClick={handleLogout}>
            <LogOut aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <section className="dashboard-main subscription-main">
        <header className="subscription-heading">
          <div>
            <Badge variant="outline" className="dashboard-eyebrow">Your pizzeria</Badge>
            <h1>Subscription</h1>
            <p>Choose the plan that gives your neighborhood shop more room to grow.</p>
          </div>
          <Button
            className="dashboard-edit-button"
            variant="outline"
            render={<Link href="/profile" />}
          >
            <Settings aria-hidden="true" />
            Edit profile
          </Button>
        </header>

        <section className="subscription-intro" aria-labelledby="subscription-title">
          <Badge variant="secondary" className="subscription-eyebrow">
            <Sparkles aria-hidden="true" />
            Plans that rise with you
          </Badge>
          <h2 id="subscription-title">
            Make room for <em>more.</em>
          </h2>
          <p>More menu space. More visibility. More happy pizza nights.</p>
        </section>

        <div className="subscription-plans">
          <Card className={`subscription-plan subscription-free ${!isPremium ? "current" : ""}`}>
            <CardContent className="subscription-plan-content">
              <div className="subscription-plan-heading">
                <span className="subscription-plan-label">The starter</span>
                <h3>Free</h3>
                <div className="subscription-price">
                  <strong>$0</strong>
                  <span>/ forever</span>
                </div>
                <p>Everything you need to get neighborhood trade started.</p>
              </div>

              <ul className="subscription-feature-list">
                <li><Check aria-hidden="true" />Up to 3 active menu items</li>
                <li><Check aria-hidden="true" />Vendor dashboard</li>
                <li><Check aria-hidden="true" />Order management</li>
              </ul>

              <Button
                type="button"
                variant="outline"
                className="subscription-plan-button"
                disabled={!isPremium}
              >
                {!isPremium ? "Current plan" : "Free plan"}
              </Button>
            </CardContent>
          </Card>

          <Card className={`subscription-plan subscription-premium ${isPremium ? "current" : ""}`}>
            <Badge variant="secondary" className="subscription-popular-badge">
              <Sparkles aria-hidden="true" />
              Most popular
            </Badge>
            <CardContent className="subscription-plan-content">
              <div className="subscription-plan-heading">
                <span className="subscription-plan-label">The full oven</span>
                <h3>Premium</h3>
                <div className="subscription-price">
                  <strong>$25</strong>
                  <span>/ once</span>
                </div>
                <p>For the shop ready to serve a little more.</p>
              </div>

              <ul className="subscription-feature-list">
                <li><Check aria-hidden="true" />Unlimited active menu items</li>
                <li><Check aria-hidden="true" />Premium vendor badge</li>
                <li><Check aria-hidden="true" />Featured menu placement</li>
                <li><Check aria-hidden="true" />Priority shop visibility</li>
              </ul>

              <Button
                type="button"
                className="subscription-premium-button"
                disabled={isPremium || isCheckoutPending}
                onClick={handleCheckout}
              >
                {isPremium
                  ? "Premium is active"
                  : isCheckoutPending
                    ? "Opening Checkout..."
                    : "Purchase Premium"}
                {!isPremium ? <ArrowRight aria-hidden="true" /> : <Check aria-hidden="true" />}
              </Button>
              <p className="subscription-demo-note">
                Premium status is activated only after verified Stripe payment.
              </p>
              {message ? (
                <p className="subscription-message" role="status">{message}</p>
              ) : null}
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
