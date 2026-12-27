"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Check, Image as ImageIcon, LockKeyhole, LogOut, Save } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

type ProfileUser = {
  id: string;
  name: string;
  email: string;
  role: "user" | "vendor" | "admin";
  profileImage: string;
};

export default function ProfilePage() {
  const [user, setUser] = useState<ProfileUser | null>(null);
  const [name, setName] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [imageVersion, setImageVersion] = useState(0);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/auth/profile")
      .then((response) => response.json())
      .then((data) => {
        if (!data.user) {
          window.location.href = "/sign-in";
          return;
        }
        setUser(data.user);
        setName(data.user.name);
        setProfileImage(data.user.profileImage || "");
      })
      .catch(() => setError("Unable to load profile.")
      )
      .finally(() => setLoading(false));
  }, []);

  const initials =
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "U";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSaved(false);
    setSaving(true);

    try {
      const response = await fetch("/api/auth/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, profileImage }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to save profile.");
        return;
      }

      setUser(data.user);
      setProfileImage(data.user.profileImage || "");
      setSaved(true);
      setImageVersion((version) => version + 1);
      window.dispatchEvent(new Event("pizzahub-auth-change"));
      window.setTimeout(() => setSaved(false), 2600);
    } catch {
      setError("Unable to save profile.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", {
      method: "POST",
      cache: "no-store",
    });
    window.dispatchEvent(new Event("pizzahub-auth-change"));
    window.location.href = "/sign-in";
  }

  if (loading) {
    return (
      <main className="profile-settings-page">
        <div className="profile-loading">Loading profile...</div>
      </main>
    );
  }

  return (
    <main className="profile-settings-page">
      <div className="profile-settings-shell">
        <header className="profile-settings-heading">
          <Link className="profile-back-link" href="/dashboard">
            <ArrowLeft aria-hidden="true" />
            Dashboard
          </Link>
          <div>
            <Badge variant="outline" className="profile-eyebrow">Personal details</Badge>
            <h1>Profile settings</h1>
            <p>Keep your Pizza Hub account looking fresh.</p>
          </div>
          <Button
            type="button"
            variant="destructive"
            className="profile-logout-button"
            onClick={handleLogout}
          >
            <LogOut aria-hidden="true" />
            <span>Sign out</span>
          </Button>
        </header>

        <form className="profile-settings-form" onSubmit={handleSubmit}>
          <Card className="profile-photo-card">
            <CardHeader className="profile-card-header">
              <div>
                <CardTitle>Profile photo</CardTitle>
                <p>Add an image link to personalize your account.</p>
              </div>
              <span className="profile-photo-icon">
                <ImageIcon aria-hidden="true" />
              </span>
            </CardHeader>
            <CardContent className="profile-photo-content">
              <Avatar size="lg" className="profile-photo-preview">
                {profileImage ? (
                  <AvatarImage
                    src={
                      profileImage.startsWith("http")
                        ? `${profileImage}${profileImage.includes("?") ? "&" : "?"}profilePreview=${imageVersion}`
                        : profileImage
                    }
                    alt={name || "Profile"}
                  />
                ) : null}
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>

              <div className="profile-photo-fields">
                <div className="profile-field">
                  <Label htmlFor="profileImage">Image URL</Label>
                  <Input
                    id="profileImage"
                    name="profileImage"
                    type="url"
                    value={profileImage}
                    onChange={(event) => {
                      setProfileImage(event.target.value);
                      setSaved(false);
                    }}
                    placeholder="https://example.com/profile.jpg"
                    className="profile-input"
                  />
                  <span className="profile-field-help">Paste a direct public image link.</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="profile-details-card">
            <CardHeader className="profile-card-header">
              <div>
                <CardTitle>Account details</CardTitle>
                <p>Your basic profile information.</p>
              </div>
              <Badge variant="secondary" className="profile-role-badge">
                {user?.role === "vendor"
                  ? "Vendor"
                  : user?.role === "admin"
                    ? "Admin"
                    : "Customer"}
              </Badge>
            </CardHeader>
            <CardContent className="profile-details-content">
              <div className="profile-field">
                <Label htmlFor="name">Full name</Label>
                <Input
                  id="name"
                  name="name"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setSaved(false);
                  }}
                  placeholder="Your name"
                  className="profile-input"
                  autoComplete="name"
                />
              </div>

              <div className="profile-field">
                <Label htmlFor="email">
                  Email address
                  <span className="profile-lock-label">
                    <LockKeyhole aria-hidden="true" />
                    Locked
                  </span>
                </Label>
                <Input
                  id="email"
                  name="email"
                  value={user?.email || ""}
                  disabled
                  className="profile-input profile-input-disabled"
                />
              </div>

              <div className="profile-field">
                <Label htmlFor="accountType">Account type</Label>
                <Input
                  id="accountType"
                  name="accountType"
                  value={
                    user?.role === "vendor"
                      ? "Vendor"
                      : user?.role === "admin"
                        ? "Admin"
                        : "Customer"
                  }
                  disabled
                  className="profile-input profile-input-disabled"
                />
              </div>

              <Separator className="profile-details-divider" />

              {error ? (
                <p className="profile-error" role="alert">{error}</p>
              ) : null}
              {saved ? (
                <p className="profile-success" role="status">
                  <Check aria-hidden="true" />
                  Profile updated
                </p>
              ) : null}

              <div className="profile-actions">
                <Button
                  type="button"
                  variant="outline"
                  className="profile-cancel-button"
                  onClick={() => {
                    setName(user?.name || "");
                    setProfileImage(user?.profileImage || "");
                    setError("");
                    setSaved(false);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" className="profile-save-button" disabled={saving}>
                  <Save aria-hidden="true" />
                  {saving ? "Saving..." : "Save changes"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </main>
  );
}
