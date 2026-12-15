import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getAuthDb } from "@/lib/mongodb";
import { createSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const role = body.role === "vendor" ? "vendor" : "customer";

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters." }, { status: 400 });
    }

    const db = await getAuthDb();
    const users = db.collection("users");
    await users.createIndex({ email: 1 }, { unique: true });
    const existingUser = await users.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const result = await users.insertOne({
      name,
      email,
      passwordHash,
      role,
      profileImage: "",
      plan: "free",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await createSession({
      id: result.insertedId.toString(),
      name,
      email,
      role,
    });

    return NextResponse.json({
      user: { id: result.insertedId.toString(), name, email, role },
    });
  } catch (error) {
    console.error("Registration failed:", error);
    return NextResponse.json(
      { error: "Unable to create account. Check the MongoDB configuration." },
      { status: 500 },
    );
  }
}
