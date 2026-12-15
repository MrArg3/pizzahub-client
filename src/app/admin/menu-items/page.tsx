"use client";

import { useEffect, useState } from "react";
import { Check, Trash2, X } from "lucide-react";
import { AdminShell } from "@/components/admin-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type MenuItem = {
  id: string;
  name: string;
  vendorName: string;
  category: string;
  imageUrl: string;
  status: "Pending" | "Approved" | "Rejected";
};

export default function AdminMenuItemsPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [updating, setUpdating] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadItems() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/menu-items", {
        cache: "no-store",
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to load menu items.");
      }
      if (!Array.isArray(data)) {
        throw new Error("The menu items response was invalid.");
      }
      setItems(data);
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Unable to load menu items.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetch("/api/admin/menu-items", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Unable to load menu items.");
        }
        return data;
      })
      .then((data) => {
        if (Array.isArray(data)) setItems(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load menu items.");
        setLoading(false);
      });
  }, []);

  async function updateStatus(item: MenuItem, status: "Approved" | "Rejected") {
    setUpdating(item.id);
    await fetch(`/api/admin/menu-items/${item.id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    await loadItems();
    setUpdating("");
  }

  async function deleteItem(item: MenuItem) {
    setUpdating(item.id);
    await fetch(`/api/admin/menu-items/${item.id}`, { method: "DELETE" });
    await loadItems();
    setUpdating("");
  }

  return (
    <AdminShell active="menu">
      <header className="admin-heading">
        <div>
          <Badge variant="outline" className="dashboard-eyebrow">
            Platform control
          </Badge>
          <h1>Manage Menu Items</h1>
          <p>Approve submitted items before they appear to customers.</p>
        </div>
      </header>

      <Card className="admin-table-card">
        <CardHeader className="admin-card-header">
          <div>
            <CardTitle>Menu review</CardTitle>
            <p>Approve items before they go live.</p>
          </div>
        </CardHeader>
        <CardContent className="admin-menu-list">
          {loading ? (
            <div className="admin-empty">Loading menu items...</div>
          ) : null}
          {error ? (
            <div className="admin-empty admin-error" role="alert">
              {error}
            </div>
          ) : null}
          {items.map((item) => (
            <div className="admin-menu-row" key={item.id}>
              <img src={item.imageUrl || "/file.svg"} alt="" />
              <div className="admin-menu-info">
                <strong>{item.name}</strong>
                <span>
                  {item.vendorName || "Independent pizzeria"} · {item.category}
                </span>
              </div>
              <Badge
                variant="secondary"
                className={`admin-status admin-status-${item.status.toLowerCase()}`}
              >
                {item.status}
              </Badge>
              {item.status === "Pending" ? (
                <>
                  <Button
                    variant="outline"
                    className="admin-approve-button"
                    onClick={() => updateStatus(item, "Approved")}
                    disabled={updating === item.id}
                  >
                    <Check aria-hidden="true" />
                    Approve
                  </Button>
                  <Button
                    variant="outline"
                    className="admin-reject-button"
                    onClick={() => updateStatus(item, "Rejected")}
                    disabled={updating === item.id}
                  >
                    <X aria-hidden="true" />
                    Reject
                  </Button>
                </>
              ) : null}
              <Button
                variant="outline"
                className="admin-delete-button"
                onClick={() => deleteItem(item)}
                disabled={updating === item.id}
              >
                <Trash2 aria-hidden="true" />
                Delete
              </Button>
            </div>
          ))}
          {!loading && !error && !items.length ? (
            <div className="admin-empty">No menu items submitted yet.</div>
          ) : null}
        </CardContent>
      </Card>
    </AdminShell>
  );
}
