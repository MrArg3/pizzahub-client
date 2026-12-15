import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { pizzahubApiHeaders, pizzahubServerUrl } from "@/lib/pizzahub-api";

export async function GET() {
  const session = await getSession();
  if (!session?.sub) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  if (session.role !== "vendor") return NextResponse.json({ error: "Vendor access required." }, { status: 403 });

  try {
    const response = await fetch(`${pizzahubServerUrl}/api/vendor/menu-items`, {
      headers: pizzahubApiHeaders(String(session.sub)),
      cache: "no-store",
    });
    return NextResponse.json(await response.json(), { status: response.status });
  } catch {
    return NextResponse.json({ error: "Unable to reach the PizzaHub API." }, { status: 502 });
  }
}
