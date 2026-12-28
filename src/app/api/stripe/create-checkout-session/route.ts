import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { createExpressJwt } from "@/lib/express-auth";
import { pizzahubServerUrl } from "@/lib/pizzahub-api";

export async function POST() {
  const session = await getSession();
  if (!session?.sub) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }
  if (session.role !== "vendor") {
    return NextResponse.json({ error: "Vendor access required." }, { status: 403 });
  }

  try {
    const token = await createExpressJwt(session.sub);
    const response = await fetch(
      `${pizzahubServerUrl}/api/stripe/create-checkout-session`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      },
    );
    const data = await response.json();

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("Stripe Checkout creation failed:", error);
    return NextResponse.json(
      { error: "Unable to reach the PizzaHub API." },
      { status: 502 },
    );
  }
}
