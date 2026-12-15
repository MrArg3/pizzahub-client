"use client";

import { useEffect, useState } from "react";
import { ShieldBan, ShieldCheck } from "lucide-react";
import { AdminShell } from "@/components/admin-shell";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: "customer" | "vendor";
  status: "active" | "blocked";
  plan: "free" | "premium";
};

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [updating, setUpdating] = useState("");

  async function loadUsers() {
    const response = await fetch("/api/admin/users");
    const data = await response.json();
    if (Array.isArray(data)) setUsers(data);
  }

  useEffect(() => {
    fetch("/api/admin/users")
      .then((response) => response.json())
      .then((data) => {
        if (Array.isArray(data)) setUsers(data);
      });
  }, []);

  async function updateStatus(user: AdminUser) {
    const nextStatus = user.status === "blocked" ? "active" : "blocked";
    setUpdating(user.id);
    await fetch(`/api/admin/users/${user.id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    await loadUsers();
    setUpdating("");
  }

  return (
    <AdminShell active="users">
      <header className="admin-heading">
        <div>
          <Badge variant="outline" className="dashboard-eyebrow">
            Platform control
          </Badge>
          <h1>Manage Users</h1>
          <p>Review account roles and manage access.</p>
        </div>
      </header>

      <Card className="admin-table-card">
        <CardHeader className="admin-card-header">
          <div>
            <CardTitle>People of PizzaHub</CardTitle>
            <p>Customer and vendor accounts created through registration.</p>
          </div>
          <Badge variant="secondary">{users.length} users</Badge>
        </CardHeader>
        <CardContent className="admin-user-list">
          {users.map((user) => {
            const initials = user.name
              .split(/\s+/)
              .slice(0, 2)
              .map((part) => part[0])
              .join("")
              .toUpperCase();
            const blocked = user.status === "blocked";

            return (
              <div className="admin-user-row" key={user.id}>
                <Avatar size="lg" className="admin-user-avatar">
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <div className="admin-user-info">
                  <strong>{user.name}</strong>
                  <span>
                    {user.email} · {user.role}
                  </span>
                </div>
                <Badge variant="outline">
                  {user.role === "vendor"
                    ? user.plan === "premium"
                      ? "Premium"
                      : "Vendor"
                    : "Customer"}
                </Badge>
                {blocked ? (
                  <Badge variant="secondary" className="admin-blocked">
                    Blocked
                  </Badge>
                ) : null}
                <Button
                  variant="outline"
                  className={
                    blocked ? "admin-unblock-button" : "admin-block-button"
                  }
                  onClick={() => updateStatus(user)}
                  disabled={updating === user.id}
                >
                  {blocked ? (
                    <ShieldCheck aria-hidden="true" />
                  ) : (
                    <ShieldBan aria-hidden="true" />
                  )}
                  {blocked ? "Unblock" : "Block"}
                </Button>
              </div>
            );
          })}
          {!users.length ? (
            <div className="admin-empty">No registered users yet.</div>
          ) : null}
        </CardContent>
      </Card>
    </AdminShell>
  );
}
