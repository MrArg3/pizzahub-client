"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  LogOut,
  ReceiptText,
  Settings,
  ShoppingBag,
  UsersRound,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

type AdminShellProps = {
  active: "overview" | "users" | "menu" | "transactions";
  children: ReactNode;
};

export function AdminShell({ active, children }: AdminShellProps) {
  const router = useRouter();
  const [name, setName] = useState("PizzaHub Admin");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data) => {
        if (!data.user) {
          router.replace("/sign-in");
          return;
        }
        if (data.user.role !== "admin") {
          router.replace("/dashboard");
          return;
        }
        setName(data.user.name || "PizzaHub Admin");
      });
  }, [router]);

  async function handleLogout() {
    await fetch("/api/auth/logout", {
      method: "POST",
      cache: "no-store",
    });
    window.dispatchEvent(new Event("pizzahub-auth-change"));
    router.replace("/sign-in");
    router.refresh();
  }

  const initials =
    name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "P";

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-profile">
          <Avatar size="lg" className="admin-profile-avatar">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <strong>{name}</strong>
            <span>admin account</span>
          </div>
        </div>

        <Separator className="admin-divider" />

        <nav className="admin-nav" aria-label="Admin navigation">
          <p className="admin-nav-label">Workspace</p>
          <Link
            className={`admin-nav-item ${active === "overview" ? "active" : ""}`}
            href="/admin"
          >
            <LayoutDashboard aria-hidden="true" />
            <span>Overview</span>
          </Link>
          <Link
            className={`admin-nav-item ${active === "users" ? "active" : ""}`}
            href="/admin/users"
          >
            <UsersRound aria-hidden="true" />
            <span>Manage Users</span>
          </Link>
          <Link
            className={`admin-nav-item ${active === "menu" ? "active" : ""}`}
            href="/admin/menu-items"
          >
            <ShoppingBag aria-hidden="true" />
            <span>Manage Menu Items</span>
          </Link>
          <Link
            className={`admin-nav-item ${active === "transactions" ? "active" : ""}`}
            href="/admin/transactions"
          >
            <ReceiptText aria-hidden="true" />
            <span>Transactions</span>
          </Link>
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-promo">
            <strong>Made for the neighborhood.</strong>
            <p>Thanks for helping PizzaHub.</p>
          </div>
          <Link className="admin-nav-item" href="/profile">
            <Settings aria-hidden="true" />
            <span>Profile settings</span>
          </Link>
          <button className="admin-sign-out" type="button" onClick={handleLogout}>
            <LogOut aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>
      </aside>
      <section className="admin-main">{children}</section>
    </main>
  );
}
