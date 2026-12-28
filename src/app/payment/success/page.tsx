"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

type VerificationState =
  | { status: "verifying" }
  | { status: "success" }
  | { status: "error"; message: string };

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [state, setState] = useState<VerificationState>({
    status: "verifying",
  });

  useEffect(() => {
    if (!sessionId) return;

    fetch("/api/stripe/verify-payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
      cache: "no-store",
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok || data.verified !== true || data.premium !== true) {
          throw new Error(data.error || "Payment verification failed.");
        }
        setState({ status: "success" });
      })
      .catch((error: unknown) => {
        setState({
          status: "error",
          message:
            error instanceof Error
              ? error.message
              : "Payment verification failed.",
        });
      });
  }, [sessionId]);

  const currentState: VerificationState = sessionId
    ? state
    : {
        status: "error",
        message: "The Stripe Checkout Session ID is missing.",
      };

  if (currentState.status === "verifying") {
    return (
      <main className="dashboard-shell">
        <section className="dashboard-main">
          <h1>Verifying your payment...</h1>
          <p>Please wait while we confirm your Stripe Checkout Session.</p>
        </section>
      </main>
    );
  }

  if (currentState.status === "error") {
    return (
      <main className="dashboard-shell">
        <section className="dashboard-main">
          <h1>Payment could not be verified</h1>
          <p role="alert">{currentState.message}</p>
          <Link href="/subscription">Return to subscription</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="dashboard-shell">
      <section className="dashboard-main">
        <h1>Premium is active</h1>
        <p>Your one-time payment was verified by the PizzaHub API.</p>
        <Link href="/subscription">View your subscription</Link>
      </section>
    </main>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<p>Loading payment details...</p>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
