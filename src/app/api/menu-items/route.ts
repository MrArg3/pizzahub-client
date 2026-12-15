import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { pizzahubApiHeaders, pizzahubServerUrl } from "@/lib/pizzahub-api";

export async function GET(request: Request) {
  try {
    const { search } = new URL(request.url);
    const response = await fetch(`${pizzahubServerUrl}/api/menu-items${search}`, {
      cache: "no-store",
    });
    return NextResponse.json(await response.json(), { status: response.status });
  } catch {
    return NextResponse.json(
      { error: "Unable to reach the PizzaHub API." },
      { status: 502 },
    );
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session?.sub) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }
  if (session.role !== "vendor") {
    return NextResponse.json(
      { error: "Only vendors can add menu items." },
      { status: 403 },
    );
  }

  try {
    const body = await request.json();
    const response = await fetch(`${pizzahubServerUrl}/api/menu-items`, {
      method: "POST",
      headers: pizzahubApiHeaders(String(session.sub)),
      body: JSON.stringify(body),
      cache: "no-store",
    });
    return NextResponse.json(await response.json(), { status: response.status });
  } catch (error) {
    console.error("Error submitting menu item:", error);
    return NextResponse.json(
      { error: "Unable to submit the menu item." },
      { status: 502 },
    );
  }
}
