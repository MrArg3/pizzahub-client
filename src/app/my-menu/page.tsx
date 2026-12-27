"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Crown,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
  Sparkles,
  UtensilsCrossed,
  UsersRound,
  Pizza,
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  location: string;
  status?: "Pending" | "Approved" | "Rejected";
};

export default function MyMenuPage() {
  const router = useRouter();
  const [userName, setUserName] = useState("Pizza Chef");
  const [userRole, setUserRole] = useState("vendor");
  const [items, setItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data) => {
        if (!data.user) {
          router.replace("/sign-in");
          return;
        }
        if (data.user.role !== "vendor") {
          router.replace("/dashboard");
          return;
        }
        setUserName(data.user.name || "Pizza Chef");
        setUserRole(data.user.role);
      })
      .catch(() => setUserName("Pizza Chef"));

    fetch("/api/vendor/menu-items")
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setItems(
            data.map((item) => ({
              id: String(item.id),
              name: String(item.name),
              category: String(item.category),
              price: Number(item.price).toFixed(2),
              image: String(item.imageUrl || ""),
              location: String(item.location || ""),
              status: item.status,
            })),
          );
        }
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
            <span>{userRole} account</span>
          </div>
        </div>

        <Separator className="dashboard-divider" />

        <nav className="dashboard-nav" aria-label="Pizzeria navigation">
          <p className="dashboard-nav-label">Workspace</p>
          <Link className="dashboard-nav-item" href="/customer-orders">
            <LayoutDashboard aria-hidden="true" />
            <span>Overview</span>
          </Link>
          <Link className="dashboard-nav-item active" href="/my-menu">
            <UtensilsCrossed aria-hidden="true" />
            <span>My menu items</span>
          </Link>
          <Link
            className="dashboard-nav-item dashboard-nav-button"
            href="/add-menu-item"
          >
            <Plus aria-hidden="true" />
            <span>Add menu item</span>
          </Link>
          <Link className="dashboard-nav-item" href="/subscription">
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

      <section className="dashboard-main my-menu-main">
        <header className="my-menu-heading">
          <div>
            <Badge variant="outline" className="dashboard-eyebrow">Your pizzeria</Badge>
            <h1>My Menu Items</h1>
            <p>Build a menu that brings hungry neighbors to your door.</p>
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

        <Card className="my-menu-card">
          <CardHeader className="my-menu-card-header">
            <div>
              <CardTitle>Your menu</CardTitle>
              <p>Approved items appear in Browse Menu.</p>
            </div>
            <Button
              className="my-menu-add-button"
              render={<Link href="/add-menu-item" />}
            >
              <Plus aria-hidden="true" />
              Add item
            </Button>
          </CardHeader>
          <CardContent className="my-menu-content">
            {items.length === 0 ? (
              <div className="my-menu-empty">
                <span className="my-menu-empty-icon">
                  <Pizza aria-hidden="true" />
                </span>
                <Badge variant="secondary" className="my-menu-empty-badge">
                  Fresh canvas
                </Badge>
                <h2>You haven&apos;t added any menu items.</h2>
                <p>Good things are on the way.</p>
              </div>
            ) : (
              <div className="my-menu-grid">
                {items.map((item, index) => (
                  <article className="my-menu-item" key={item.id} style={{ "--menu-delay": `${index * 70}ms` } as React.CSSProperties}>
                    <div className="my-menu-item-image">
                      {item.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={item.image} alt={item.name} />
                      ) : (
                        <Pizza aria-hidden="true" />
                      )}
                    </div>
                    <div className="my-menu-item-info">
                      <div className="my-menu-item-title">
                        <h3>{item.name}</h3>
                        <strong>${item.price}</strong>
                      </div>
                      <div className="my-menu-item-meta">
                        <Badge variant="secondary">{item.category}</Badge>
                        <span>{item.location}</span>
                      </div>
                    </div>
                    {item.status ? (
                      <Badge
                        variant="secondary"
                        className={`my-menu-status my-menu-status-${item.status.toLowerCase()}`}
                      >
                        {item.status}
                      </Badge>
                    ) : null}
                  </article>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </section>

    </main>
  );
}
