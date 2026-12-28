import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { createExpressJwt } from "@/lib/express-auth";
import { pizzahubServerUrl } from "@/lib/pizzahub-api";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session?.sub) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }
  if (session.role !== "vendor") {
    return NextResponse.json({ error: "Vendor access required." }, { status: 403 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "A valid JSON body is required." },
      { status: 400 },
    );
  }

  try {
    const token = await createExpressJwt(session.sub);
    const response = await fetch(
      `${pizzahubServerUrl}/api/stripe/verify-payment`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ sessionId: body.sessionId }),
        cache: "no-store",
      },
    );
    const data = await response.json();

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("Stripe payment verification failed:", error);
    return NextResponse.json(
      { error: "Unable to reach the PizzaHub API." },
      { status: 502 },
    );
  }
}
