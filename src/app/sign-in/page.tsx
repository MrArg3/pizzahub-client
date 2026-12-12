import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AuthForm } from "@/components/auth-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const metadata: Metadata = {
  title: "Sign in — Pizza Hub",
};

export default function SignInPage() {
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
          <AuthForm className="auth-form">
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
              />
            </div>
            <Button className="auth-submit" type="submit">
              <span>Sign in</span>
              <ArrowRight aria-hidden="true" />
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
