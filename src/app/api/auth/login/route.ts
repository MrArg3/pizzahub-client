import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getAuthDb } from "@/lib/mongodb";
import { createSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const db = await getAuthDb();
    const user = await db.collection("users").findOne({ email });
    if (!user || typeof user.passwordHash !== "string") {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);
    if (!passwordMatches) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    const role =
      user.role === "vendor"
        ? "vendor"
        : user.role === "admin"
          ? "admin"
          : "customer";
    await createSession({
      id: user._id.toString(),
      name: String(user.name),
      email,
      role,
      profileImage: typeof user.profileImage === "string" ? user.profileImage : "",
    });

    return NextResponse.json({
      user: { id: user._id.toString(), name: String(user.name), email, role },
    });
  } catch (error) {
    console.error("Login failed:", error);
    return NextResponse.json(
      { error: "Unable to sign in. Check the MongoDB configuration." },
      { status: 500 },
    );
  }
}
