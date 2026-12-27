import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim().toLowerCase();
    const password = String(formData.get("password") || "");
    const requestedRole = formData.get("role");
    if (
      requestedRole !== null &&
      requestedRole !== "user" &&
      requestedRole !== "vendor"
    ) {
      return NextResponse.json(
        { error: "Only user and vendor signup roles are allowed." },
        { status: 400 },
      );
    }
    const role = requestedRole === "vendor" ? "vendor" : "user";
    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters." }, { status: 400 });
    }

    return auth.api.signUpEmail({
      body: {
        name,
        email,
        password,
        role,
      },
      headers: request.headers,
      asResponse: true,
    });
  } catch {
    console.error("Registration failed.");
    return NextResponse.json(
      { error: "Unable to create account. Please try again." },
      { status: 500 },
    );
  }
}
