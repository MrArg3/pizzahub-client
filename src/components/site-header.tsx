"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, LogOut, UserRound } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  profileImage?: string;
};

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [sessionUser, setSessionUser] = useState<CurrentUser | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  function refreshSession() {
    setCheckingSession(true);
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data) => setSessionUser(data.user || null))
      .catch(() => setSessionUser(null))
      .finally(() => setCheckingSession(false));
  }

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => response.json())
      .then((data) => setSessionUser(data.user || null))
      .catch(() => setSessionUser(null))
      .finally(() => setCheckingSession(false));

    const handleAuthChange = () => refreshSession();
    window.addEventListener("pizzahub-auth-change", handleAuthChange);
    return () => window.removeEventListener("pizzahub-auth-change", handleAuthChange);
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", {
      method: "POST",
      cache: "no-store",
    });
    setSessionUser(null);
    window.dispatchEvent(new Event("pizzahub-auth-change"));
    router.replace("/sign-in");
    router.refresh();
  }

  const initials = sessionUser?.name
    ? sessionUser.name
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase()
    : "U";

  const roleLabel =
    sessionUser?.role === "vendor"
      ? "Vendor"
      : sessionUser?.role === "admin"
        ? "Admin"
        : "Customer";
  const isAdmin = sessionUser?.role === "admin";
  const dashboardHref = isAdmin ? "/admin" : "/dashboard";
  const dashboardRoutes = [
    "/dashboard",
    "/my-menu",
    "/add-menu-item",
    "/customer-orders",
    "/my-orders",
    "/subscription",
    "/profile",
  ];
  const homeActive = pathname === "/";
  const browseActive = pathname === "/browse-menu";
  const dashboardActive =
    (isAdmin && pathname.startsWith("/admin")) ||
    (!isAdmin &&
      dashboardRoutes.some(
        (route) => pathname === route || pathname.startsWith(`${route}/`),
      ));

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <Link className="brand" href="/" aria-label="Pizza Hub home">
          <Image
            src="/pizzahub-logo.png"
            alt="Pizza Hub"
            width={160}
            height={20}
            priority
            className="brand-logo"
          />
        </Link>

        <div className="nav-links">
          <Link
            className={`nav-link ${homeActive ? "active" : ""}`}
            href="/"
            aria-current={homeActive ? "page" : undefined}
          >
            Home
          </Link>
          <Link
            className={`nav-link ${browseActive ? "active" : ""}`}
            href="/browse-menu"
            aria-current={browseActive ? "page" : undefined}
          >
            Browse menu
          </Link>
          {!checkingSession && sessionUser ? (
            <Link
              className={`nav-link dashboard-nav-link ${dashboardActive ? "active" : ""}`}
              href={dashboardHref}
              aria-current={dashboardActive ? "page" : undefined}
            >
              Dashboard
            </Link>
          ) : null}
        </div>

        <div className="nav-actions">
          <button className="cart-button" type="button" aria-label="Cart, 0 items">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 3h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 1.9-1.4L21 7H6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="20" r="1.4" fill="currentColor" />
              <circle cx="18" cy="20" r="1.4" fill="currentColor" />
            </svg>
            <span className="cart-count">0</span>
          </button>
          {!checkingSession && (sessionUser ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <button
                    className="profile-trigger"
                    type="button"
                    aria-label="Open profile menu"
                  />
                }
              >
                <Avatar size="default" className="profile-avatar">
                  {sessionUser.profileImage ? (
                    <AvatarImage src={sessionUser.profileImage} alt={sessionUser.name} />
                  ) : null}
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                sideOffset={10}
                className="profile-menu"
              >
                <div className="profile-menu-header">
                  <Avatar size="lg" className="profile-menu-avatar">
                    {sessionUser.profileImage ? (
                      <AvatarImage src={sessionUser.profileImage} alt={sessionUser.name} />
                    ) : null}
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <div className="profile-menu-identity">
                    <strong>{sessionUser.name || "Account"}</strong>
                    <span>{roleLabel}</span>
                  </div>
                </div>

                <DropdownMenuSeparator className="profile-menu-separator" />

                <DropdownMenuItem
                  className="profile-menu-item"
                  render={<Link href={dashboardHref} />}
                >
                  <LayoutDashboard aria-hidden="true" />
                  Dashboard
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="profile-menu-item"
                  render={<Link href="/profile" />}
                >
                  <UserRound aria-hidden="true" />
                  Profile settings
                </DropdownMenuItem>

                <DropdownMenuSeparator className="profile-menu-separator" />

                <DropdownMenuItem
                  variant="destructive"
                  className="profile-menu-item profile-sign-out"
                  onClick={handleLogout}
                >
                  <LogOut aria-hidden="true" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link className="sign-in" href="/sign-in">
                Sign in
              </Link>
              <Link className="join-button" href="/register">
                Join free
              </Link>
            </>
          ))}
        </div>
      </nav>
    </header>
  );
}
