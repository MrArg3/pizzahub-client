"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  LayoutDashboard,
  LogOut,
  Settings,
  ShoppingBag,
  Sparkles,
  Pizza,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type CurrentUser = {
  name: string;
  role: string;
};

export default function MyOrdersPage() {
  const [user, setUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data) => {
        if (!data.user) {
          window.location.href = "/sign-in";
          return;
        }
        setUser(data.user);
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
  const initials =
    displayName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "P";
  const role = user?.role === "vendor" ? "Vendor" : "Customer";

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
          <Link className="dashboard-nav-item" href="/dashboard">
            <LayoutDashboard aria-hidden="true" />
            <span>Overview</span>
          </Link>
          <Link className="dashboard-nav-item active" href="/my-orders">
            <ShoppingBag aria-hidden="true" />
            <span>My orders</span>
          </Link>
        </nav>

        <div className="dashboard-sidebar-bottom">
          <div className="dashboard-promo">
            <span className="dashboard-promo-icon">
              <Sparkles aria-hidden="true" />
            </span>
            <strong>Made for the neighborhood.</strong>
            <p>Thanks for supporting local pizza.</p>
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

      <section className="dashboard-main my-orders-main">
        <header className="my-orders-heading">
          <div>
            <Badge variant="outline" className="dashboard-eyebrow">
              Your pizza nights
            </Badge>
            <h1>My Orders</h1>
            <p>Your orders and all the good stuff in one place.</p>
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

        <Card className="my-orders-card">
          <CardHeader className="my-orders-card-header">
            <div>
              <CardTitle>Your orders</CardTitle>
              <p>All the good stuff you&apos;ve ordered.</p>
            </div>
            <Button className="my-orders-find-button" render={<Link href="/browse-menu" />}>
              Find a pizza
              <ArrowRight aria-hidden="true" />
            </Button>
          </CardHeader>
          <CardContent className="my-orders-content">
            <div className="my-orders-empty">
              <span className="my-orders-pizza">
                <Pizza aria-hidden="true" />
              </span>
              <h2>Your first delicious order is waiting.</h2>
              <p>Good things are on the way.</p>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
