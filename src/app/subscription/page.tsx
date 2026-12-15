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
  role: "customer" | "vendor";
  plan?: "free" | "premium";
};

export default function SubscriptionPage() {
  const [user, setUser] = useState<SubscriptionUser | null>(null);
  const [upgrading, setUpgrading] = useState(false);
  const [message, setMessage] = useState("");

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
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  }

  async function handleUpgrade() {
    setUpgrading(true);
    setMessage("");

    try {
      const response = await fetch("/api/auth/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: "premium" }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Unable to upgrade this account.");
        return;
      }

      setUser(data.user);
      setMessage("Your Premium plan is active.");
    } catch {
      setMessage("Unable to upgrade this account.");
    } finally {
      setUpgrading(false);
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
  const isPremium = user?.plan === "premium";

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
                  <span>/ month</span>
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
                onClick={handleUpgrade}
                disabled={isPremium || upgrading}
              >
                {isPremium
                  ? "Premium is active"
                  : upgrading
                    ? "Activating..."
                    : "Upgrade to Premium"}
                {!isPremium ? <ArrowRight aria-hidden="true" /> : <Check aria-hidden="true" />}
              </Button>
              <p className="subscription-demo-note">
                Demo checkout — no payment is collected.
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
