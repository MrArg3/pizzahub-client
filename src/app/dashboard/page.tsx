"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Clock3,
  Crown,
  LayoutDashboard,
  LogOut,
  PackageCheck,
  Pizza,
  Plus,
  Settings,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  UserRound,
  UsersRound,
  XCircle,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: string;
};

type VendorMenuItem = {
  status?: string;
};

export default function DashboardPage() {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [vendorMenuItems, setVendorMenuItems] = useState<VendorMenuItem[]>([]);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data) => {
        if (data.user?.role === "admin") {
          window.location.href = "/admin";
          return;
        }
        setUser(data.user || null);

        if (data.user?.role === "vendor") {
          fetch("/api/vendor/menu-items", { cache: "no-store" })
            .then((response) => response.json())
            .then((items) => {
              if (Array.isArray(items)) setVendorMenuItems(items);
            })
            .catch(() => setVendorMenuItems([]));
        }
      })
      .catch(() => setUser(null));
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", {
      method: "POST",
      cache: "no-store",
    });
    window.dispatchEvent(new Event("pizzahub-auth-change"));
    window.location.href = "/sign-in";
  }

  const displayName = user?.name || "Pizza Lover";
  const firstName = displayName.split(/\s+/)[0] || "Pizza Lover";
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const role = user?.role === "vendor" ? "Vendor" : "Customer";
  const isVendor = user?.role === "vendor";
  const pendingMenuItems = vendorMenuItems.filter(
    (item) => String(item.status || "").toLowerCase() === "pending",
  ).length;
  const activeMenuItems = vendorMenuItems.filter(
    (item) => String(item.status || "").toLowerCase() === "approved",
  ).length;

  const stats = [
    {
      label: "Total orders",
      value: "0",
      detail: "Your pizza history",
      icon: ShoppingBag,
      tone: "pepper",
    },
    {
      label: "Pending",
      value: "0",
      detail: "Preparing now",
      icon: Clock3,
      tone: "gold",
    },
    {
      label: "Accepted",
      value: "0",
      detail: "Hot and happy",
      icon: PackageCheck,
      tone: "sage",
    },
    {
      label: "Rejected / cancelled",
      value: "0",
      detail: "Changed their mind",
      icon: XCircle,
      tone: "rose",
    },
  ];
  const vendorStats = [
    {
      label: "Menu items",
      value: String(vendorMenuItems.length),
      detail: "Your full menu",
      icon: UtensilsCrossed,
      tone: "pepper",
    },
    {
      label: "Active items",
      value: String(activeMenuItems),
      detail: "Ready to order",
      icon: PackageCheck,
      tone: "gold",
    },
    {
      label: "Pending items",
      value: String(pendingMenuItems),
      detail: "Waiting for admin review",
      icon: Clock3,
      tone: "sage",
    },
    {
      label: "Accepted orders",
      value: "0",
      detail: "On the way to happy",
      icon: UsersRound,
      tone: "rose",
    },
  ];
  const visibleStats = isVendor ? vendorStats : stats;

  return (
    <main className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <div className="dashboard-profile">
          <Avatar size="lg" className="dashboard-profile-avatar">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <strong>{displayName}</strong>
            <span>{role} account</span>
          </div>
        </div>

        <Separator className="dashboard-divider" />

        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          <p className="dashboard-nav-label">Workspace</p>
          <Link className="dashboard-nav-item active" href="/dashboard">
            <LayoutDashboard aria-hidden="true" />
            <span>Overview</span>
          </Link>
          {isVendor ? (
            <>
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
              <Link className="dashboard-nav-item" href="/subscription">
                <Crown aria-hidden="true" />
                <span>Subscription</span>
              </Link>
            </>
          ) : (
            <Link className="dashboard-nav-item" href="/my-orders">
              <ShoppingBag aria-hidden="true" />
              <span>My orders</span>
            </Link>
          )}
        </nav>

        <div className="dashboard-sidebar-bottom">
          <div className="dashboard-promo">
            <span className="dashboard-promo-icon">
              {isVendor ? <Crown aria-hidden="true" /> : <Sparkles aria-hidden="true" />}
            </span>
            <strong>
              {isVendor ? "Grow beyond the block." : "Made for the neighborhood."}
            </strong>
            <p>
              {isVendor
                ? "A bigger spotlight is waiting for your pizzeria."
                : "Thanks for supporting local pizza."}
            </p>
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

      <section className="dashboard-main">
        <header className="dashboard-heading">
          <div>
            <Badge variant="outline" className="dashboard-eyebrow">
              {isVendor ? "Your pizzeria" : "Your pizza nights"}
            </Badge>
            <h1>
              Good {firstName}, here&apos;s the scoop.
              <span className="dashboard-name-shape" aria-hidden="true">
                {isVendor ? "PIZZERIA" : "PIZZA"}
              </span>
            </h1>
            <p>
              {isVendor
                ? "Here&apos;s what&apos;s happening at your shop today"
                : "Fresh cravings, recent orders, and everything in one place."}
            </p>
          </div>
          <Button
            className="dashboard-edit-button"
            variant="outline"
            render={<Link href="/profile" />}
          >
            <UserRound aria-hidden="true" />
            Edit profile
          </Button>
        </header>

        <div className="dashboard-stat-grid">
          {visibleStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card
                className={`dashboard-stat-card dashboard-stat-${stat.tone}`}
                style={{ "--stat-delay": `${index * 80}ms` } as React.CSSProperties}
                key={stat.label}
              >
                <CardHeader className="dashboard-stat-header">
                  <span className="dashboard-stat-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>{stat.label}</span>
                </CardHeader>
                <CardContent className="dashboard-stat-content">
                  <strong>{stat.value}</strong>
                  <p>{stat.detail}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="dashboard-orders-card">
          <CardHeader className="dashboard-orders-header">
            <div>
              <CardTitle>{isVendor ? "Recent customer orders" : "Recent orders"}</CardTitle>
              <p>
                {isVendor
                  ? "A quick look at what's happening."
                  : "A quick look at what&apos;s happening."}
              </p>
            </div>
            <Link className="dashboard-view-all" href="/my-orders">
              View all
              <ArrowRight aria-hidden="true" />
            </Link>
          </CardHeader>
          <CardContent className="dashboard-orders-content">
            {isVendor ? (
              <div className="vendor-orders-layout">
                <div className="dashboard-empty-state">
                  <span className="dashboard-empty-icon">
                    <Pizza aria-hidden="true" />
                  </span>
                  <Badge variant="secondary" className="dashboard-empty-badge">
                    Kitchen is ready
                  </Badge>
                  <h2>Nothing on the table just yet.</h2>
                  <p>Orders from your customers will show up here.</p>
                </div>
                <aside className="vendor-premium-card">
                  <span className="vendor-premium-icon">
                    <Sparkles aria-hidden="true" />
                  </span>
                  <small>Grow your pizzeria</small>
                  <strong>More room to rise.</strong>
                  <p>Upgrade for unlimited menu items, a premium badge, and featured placement.</p>
                  <Button
                    className="vendor-premium-button"
                    variant="secondary"
                    render={<Link href="/subscription" />}
                  >
                    Explore premium
                    <ArrowRight aria-hidden="true" />
                  </Button>
                </aside>
              </div>
            ) : (
              <div className="dashboard-empty-state">
                <span className="dashboard-empty-icon">
                  <Pizza aria-hidden="true" />
                </span>
                <Badge variant="secondary" className="dashboard-empty-badge">
                  Table for one
                </Badge>
                <h2>No cravings counted yet.</h2>
                <p>Find a neighborhood favorite and place your first order.</p>
                <Button className="dashboard-browse-button" render={<Link href="/browse-menu" />}>
                  Browse the menu
                  <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
