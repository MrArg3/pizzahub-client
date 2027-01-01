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
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        body: form,
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to create account.");
        return;
      }

      window.dispatchEvent(new Event("pizzahub-auth-change"));
      router.push("/");
      router.refresh();
    } catch {
      setError("Unable to create account. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignUp() {
    setError("");
    setGoogleLoading(true);

    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      });
    } catch {
      setError("Google sign-up is unavailable. Please try again.");
      setGoogleLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-background" aria-hidden="true" />
      <Card className="auth-card auth-register-card">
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
          <CardTitle className="auth-title">Let&apos;s make it official</CardTitle>
          <AuthForm className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-field">
              <Label className="auth-label" htmlFor="name">Full name</Label>
              <Input
                className="auth-input"
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
              />
            </div>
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
                placeholder="6+ characters, uppercase & lowercase"
                autoComplete="new-password"
                required
                minLength={6}
              />
            </div>
            <div className="auth-field">
              <Label className="auth-label" htmlFor="role">I&apos;m here as</Label>
              <NativeSelect
                className="auth-select"
                id="role"
                name="role"
                defaultValue="user"
              >
                <NativeSelectOption value="user">
                  A pizza lover (Customer)
                </NativeSelectOption>
                <NativeSelectOption value="vendor">
                  A pizzeria owner (Vendor)
                </NativeSelectOption>
              </NativeSelect>
            </div>
            {error && <p className="auth-error" role="alert">{error}</p>}
            <Button className="auth-submit" type="submit" disabled={loading}>
              <span>{loading ? "Creating..." : "Create my account"}</span>
              <ArrowRight aria-hidden="true" />
            </Button>
          </AuthForm>
          <div className="auth-divider">
            <span>or</span>
          </div>
          <Button
            className="auth-google-button"
            type="button"
            variant="outline"
            onClick={handleGoogleSignUp}
            disabled={googleLoading || loading}
          >
            <span aria-hidden="true">G</span>
            {googleLoading ? "Connecting..." : "Continue with Google"}
          </Button>
          <p className="auth-switch">
            Already one of us? <Link href="/sign-in">Sign in</Link>
          </p>
          <p className="auth-note">
            Admin access is reserved; it can&apos;t be created through public registration.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
