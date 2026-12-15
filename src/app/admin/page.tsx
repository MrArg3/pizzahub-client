"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Pizza,
  ShoppingBag,
  UsersRound,
  WalletCards,
} from "lucide-react";
import { AdminShell } from "@/components/admin-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Stats = {
  registeredUsers: number;
  localPizzerias: number;
  menuItems: number;
  transactions: number;
};

type MenuItem = {
  id: string;
  name: string;
  vendorName: string;
  imageUrl: string;
  status: string;
};

export default function AdminOverviewPage() {
  const [stats, setStats] = useState<Stats>({
    registeredUsers: 0,
    localPizzerias: 0,
    menuItems: 0,
    transactions: 0,
  });
  const [items, setItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/admin/stats").then((response) => response.json()),
      fetch("/api/admin/menu-items").then((response) => response.json()),
    ]).then(([statsData, itemsData]) => {
      if (!statsData.error) setStats(statsData);
      if (Array.isArray(itemsData)) setItems(itemsData.slice(0, 6));
    });
  }, []);

  const cards = [
    {
      label: "Registered users",
      value: stats.registeredUsers,
      detail: "Across every role",
      icon: UsersRound,
    },
    {
      label: "Local pizzerias",
      value: stats.localPizzerias,
      detail: "Independent shops",
      icon: Pizza,
    },
    {
      label: "Menu items",
      value: stats.menuItems,
      detail: "Across all shops",
      icon: ShoppingBag,
    },
    {
      label: "Transactions",
      value: stats.transactions,
      detail: "Payment records",
      icon: WalletCards,
    },
  ];

  return (
    <AdminShell active="overview">
      <header className="admin-heading">
        <div>
          <Badge variant="outline" className="dashboard-eyebrow">
            Platform control
          </Badge>
          <h1>Good PizzaHub, here&apos;s the scoop.</h1>
          <p>A little overview of what&apos;s cooking on the platform.</p>
        </div>
        <Badge variant="secondary" className="admin-live-badge">
          Live overview
        </Badge>
      </header>

      <div className="admin-stat-grid">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Card className="admin-stat-card" key={card.label}>
              <CardContent>
                <span className="admin-stat-icon">
                  <Icon aria-hidden="true" />
                </span>
                <p>{card.label}</p>
                <strong>{card.value}</strong>
                <small>{card.detail}</small>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="admin-review-card">
        <CardHeader className="admin-card-header">
          <div>
            <CardTitle>Recently submitted items</CardTitle>
            <p>A quick look at what&apos;s happening.</p>
          </div>
          <Link className="admin-view-all" href="/admin/menu-items">
            View all <ArrowRight aria-hidden="true" />
          </Link>
        </CardHeader>
        <CardContent className="admin-review-content">
          {items.length ? (
            items.map((item) => (
              <div className="admin-review-row" key={item.id}>
                <img src={item.imageUrl || "/file.svg"} alt="" />
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.vendorName || "Independent pizzeria"}</span>
                </div>
                <Badge
                  variant="secondary"
                  className={`admin-status admin-status-${item.status.toLowerCase()}`}
                >
                  {item.status}
                </Badge>
              </div>
            ))
          ) : (
            <div className="admin-empty">No submitted items yet.</div>
          )}
        </CardContent>
      </Card>
    </AdminShell>
  );
}
