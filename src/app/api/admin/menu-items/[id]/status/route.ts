import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { pizzahubApiHeaders, pizzahubServerUrl } from "@/lib/pizzahub-api";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const session = await getSession();
  if (!session?.sub) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }
  if (session.role !== "admin") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  const { id } = await context.params;
  try {
    const body = await request.json();
    const response = await fetch(
      `${pizzahubServerUrl}/api/admin/menu-items/${id}/status`,
      {
        method: "PATCH",
        headers: pizzahubApiHeaders(String(session.sub)),
        body: JSON.stringify(body),
        cache: "no-store",
      },
    );
    return NextResponse.json(await response.json(), { status: response.status });
  } catch {
    return NextResponse.json(
      { error: "Unable to reach the PizzaHub API." },
      { status: 502 },
    );
  }
}