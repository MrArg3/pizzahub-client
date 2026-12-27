"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

export default function AddMenuItemPage() {
  const [userName, setUserName] = useState("Pizza Chef");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    const form = new FormData(event.currentTarget);
    const imageUrl = String(form.get("imageUrl") || "").trim();
    if (imageUrl && !/^https?:\/\/.+/i.test(imageUrl)) {
      setError("Enter a valid image URL.");
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/menu-items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          category: form.get("category"),
          description: form.get("description"),
          price: form.get("price"),
          location: form.get("location"),
          imageUrl,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        // setError(data.error || "Unable to submit the menu item.");
        return;
      }

      setSuccess("Submitted for review. It will appear after admin approval.");
      event.currentTarget.reset();
    } catch {
      setError("Unable to submit the menu item.");
    } finally {
      setSubmitting(false);
    }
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
          <Link className="dashboard-nav-item" href="/customer-orders">
            <LayoutDashboard aria-hidden="true" />
            <span>Overview</span>
          </Link>
          <Link className="dashboard-nav-item" href="/my-menu">
            <UtensilsCrossed aria-hidden="true" />
            <span>My menu items</span>
          </Link>
          <Link className="dashboard-nav-item active" href="/add-menu-item">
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

      <section className="dashboard-main add-menu-main">
        <header className="add-menu-heading">
          <div>
            <Badge variant="outline" className="dashboard-eyebrow">Your pizzeria</Badge>
            <h1>Add Menu Item</h1>
            <p>Here&apos;s what&apos;s happening at your shop today</p>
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

        <Card className="add-menu-card">
          <CardHeader className="add-menu-card-header">
            <CardTitle>Add something delicious</CardTitle>
            <p>Your menu item will be reviewed before it appears to customers.</p>
          </CardHeader>
          <CardContent className="add-menu-card-content">
            <form className="add-menu-form" onSubmit={handleSubmit}>
              <div className="add-menu-form-grid">
                <div className="add-menu-field">
                  <Label htmlFor="item-name">Item name</Label>
                  <Input
                    id="item-name"
                    name="name"
                    placeholder="e.g. Sunday Sausage"
                    className="add-menu-input"
                    required
                  />
                </div>
                <div className="add-menu-field">
                  <Label htmlFor="item-category">Category</Label>
                  <NativeSelect
                    id="item-category"
                    name="category"
                    defaultValue="Classic Pizzas"
                    className="add-menu-select"
                  >
                    <NativeSelectOption value="Classic Pizzas">Classic Pizzas</NativeSelectOption>
                    <NativeSelectOption value="Vegetarian Pizzas">Vegetarian Pizzas</NativeSelectOption>
                    <NativeSelectOption value="Meat Lovers">Meat Lovers</NativeSelectOption>
                    <NativeSelectOption value="Specialty / Gourmet Pizzas">Specialty / Gourmet Pizzas</NativeSelectOption>
                    <NativeSelectOption value="Sides & Appetizers">Sides &amp; Appetizers</NativeSelectOption>
                    <NativeSelectOption value="Beverages & Desserts">Beverages &amp; Desserts</NativeSelectOption>
                  </NativeSelect>
                </div>
              </div>

              <div className="add-menu-field">
                <Label htmlFor="item-description">Description</Label>
                <Textarea
                  id="item-description"
                  name="description"
                  placeholder="What makes it special?"
                  className="add-menu-textarea"
                  required
                />
              </div>

              <div className="add-menu-form-grid">
                <div className="add-menu-field">
                  <Label htmlFor="item-price">Price (৳)</Label>
                  <Input
                    id="item-price"
                    name="price"
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="0.00"
                    className="add-menu-input"
                    required
                  />
                </div>
                <div className="add-menu-field">
                  <Label htmlFor="item-location">Location</Label>
                  <Input
                    id="item-location"
                    name="location"
                    defaultValue="Brooklyn, NY"
                    className="add-menu-input"
                    required
                  />
                </div>
              </div>

              <div className="add-menu-field">
                <Label htmlFor="item-image">Image URL</Label>
                <Input
                  id="item-image"
                  name="imageUrl"
                  type="url"
                  placeholder="Paste an image link; sample photo used if blank"
                  className="add-menu-input"
                />
                <span className="add-menu-field-help">Optional</span>
              </div>

              {error ? <p className="add-menu-error" role="alert">{error}</p> : null}
              {success ? <p className="add-menu-success" role="status">{success}</p> : null}

              <Button className="add-menu-submit" type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit for review"}
                <ArrowRight aria-hidden="true" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
