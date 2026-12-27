"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Crown,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  UsersRound,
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

export default function CustomerOrdersPage() {
  const [userName, setUserName] = useState("Pizza Chef");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data) => {
        if (!data.user) {
          window.location.href = "/sign-in";
          return;
        }
        if (data.user.role !== "vendor") {
          window.location.href = "/my-orders";
          return;
        }
        setUserName(data.user.name || "Pizza Chef");
      })
      .catch(() => setUserName("Pizza Chef"));
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", {
      method: "POST",
      cache: "no-store",
    });
    window.dispatchEvent(new Event("pizzahub-auth-change"));
    window.location.href = "/sign-in";
  }

  const initials =
    userName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "PC";

  return (
    <main className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <div className="dashboard-profile">
          <Avatar size="lg" className="dashboard-profile-avatar">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <strong>{userName}</strong>
            <span>Vendor account</span>
          </div>
        </div>

        <Separator className="dashboard-divider" />

        <nav className="dashboard-nav" aria-label="Pizzeria navigation">
          <p className="dashboard-nav-label">Workspace</p>
          <Link className="dashboard-nav-item" href="/subscription">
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
          <Link className="dashboard-nav-item active" href="/customer-orders">
            <UsersRound aria-hidden="true" />
            <span>Customer orders</span>
          </Link>
          <Link className="dashboard-nav-item" href="/dashboard">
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

      <section className="dashboard-main customer-orders-main">
        <header className="customer-orders-heading">
          <div>
            <Badge variant="outline" className="dashboard-eyebrow">
              Your pizzeria
            </Badge>
            <h1>
              Customer Orders
              <span className="customer-orders-name-shape" aria-hidden="true">
                ORDERS
              </span>
            </h1>
            <p>Review and manage every order for your shop.</p>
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

        <div className="customer-orders-status-grid" aria-label="Order status summary">
          <Card className="customer-orders-status-card">
            <CardContent>
              <span className="customer-orders-status-icon pending">
                <ShoppingBag aria-hidden="true" />
              </span>
              <div>
                <strong>0</strong>
                <p>Pending</p>
              </div>
            </CardContent>
          </Card>
          <Card className="customer-orders-status-card">
            <CardContent>
              <span className="customer-orders-status-icon accepted">
                <UtensilsCrossed aria-hidden="true" />
              </span>
              <div>
                <strong>0</strong>
                <p>Accepted</p>
              </div>
            </CardContent>
          </Card>
          <Card className="customer-orders-status-card">
            <CardContent>
              <span className="customer-orders-status-icon completed">
                <Crown aria-hidden="true" />
              </span>
              <div>
                <strong>0</strong>
                <p>Completed</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="customer-orders-card">
          <CardHeader className="customer-orders-card-header">
            <div>
              <CardTitle>All customer orders</CardTitle>
              <p>New orders will appear here.</p>
            </div>
            <Badge variant="secondary" className="customer-orders-live-badge">
              <span aria-hidden="true" />
              Kitchen live
            </Badge>
          </CardHeader>
          <CardContent className="customer-orders-content">
            <div className="customer-orders-empty">
              <span className="customer-orders-empty-icon">
                <ShoppingBag aria-hidden="true" />
              </span>
              <h2>No customer orders yet.</h2>
              <p>When a pizza lover places an order, you&apos;ll see it here.</p>
              <Button
                className="customer-orders-menu-button"
                render={<Link href="/my-menu" />}
              >
                View my menu
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
