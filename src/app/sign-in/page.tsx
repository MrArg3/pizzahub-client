"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { AuthForm } from "@/components/auth-form";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SignInPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") || "");

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          password,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to sign in.");
        return;
      }

      window.dispatchEvent(new Event("pizzahub-auth-change"));
      router.push(data.user?.role === "admin" ? "/admin" : "/");
      router.refresh();
    } catch {
      setError("Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    setError("");
    setGoogleLoading(true);

    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch {
      setError("Google sign-in is unavailable. Please try again.");
      setGoogleLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-background" aria-hidden="true" />
      <Card className="auth-card">
        <CardHeader className="auth-card-head">
          <Link href="/" className="auth-logo" aria-label="Pizza Hub home">
            <Image
              src="/pizzahub-logo.png"
              alt="Pizza Hub"
              width={150}
              height={48}
              priority
            />
          </Link>
        </CardHeader>
        <CardContent>
          <CardTitle className="auth-title">Welcome back</CardTitle>
          <AuthForm className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <Label className="auth-label" htmlFor="email">Email address</Label>
              <Input
                className="auth-input"
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div className="auth-field">
              <Label className="auth-label" htmlFor="password">Password</Label>
              <Input
                className="auth-input"
                id="password"
                name="password"
                type="password"
                placeholder="Your password"
                autoComplete="current-password"
                required
                minLength={6}
              />
            </div>
            {error && <p className="auth-error" role="alert">{error}</p>}
            <Button className="auth-submit" type="submit" disabled={loading}>
              <span>{loading ? "Signing in..." : "Sign in"}</span>
              <ArrowRight aria-hidden="true" />
            </Button>
            <div className="auth-divider">
              <span>or</span>
            </div>
            <Button
              className="auth-google-button"
              type="button"
              variant="outline"
              onClick={handleGoogleSignIn}
              disabled={googleLoading || loading}
            >
              <span aria-hidden="true">G</span>
              {googleLoading ? "Connecting..." : "Continue with Google"}
            </Button>
          </AuthForm>
          <p className="auth-switch">
            New to PizzaHub? <Link href="/register">Create an account</Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
