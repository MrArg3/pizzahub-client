import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AuthForm } from "@/components/auth-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";

export const metadata: Metadata = {
  title: "Create an account — Pizza Hub",
};

export default function RegisterPage() {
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
          <AuthForm className="auth-form">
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
              />
            </div>
            <div className="auth-field">
              <Label className="auth-label" htmlFor="role">I&apos;m here as</Label>
              <NativeSelect
                className="auth-select"
                id="role"
                name="role"
                defaultValue="customer"
              >
                <NativeSelectOption value="customer">
                  A pizza lover (Customer)
                </NativeSelectOption>
                <NativeSelectOption value="vendor">
                  A pizzeria owner (Vendor)
                </NativeSelectOption>
              </NativeSelect>
            </div>
            <Button className="auth-submit" type="submit">
              <span>Create my account</span>
              <ArrowRight aria-hidden="true" />
            </Button>
          </AuthForm>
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
