import { NextResponse } from "next/server";
import { auth, clearSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    await clearSession();
    return auth.api.signOut({
      headers: request.headers,
      asResponse: true,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to sign out." },
      { status: 500 },
    );
  }
}
