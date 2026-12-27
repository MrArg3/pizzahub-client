import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getAuthDb } from "@/lib/mongodb";

function normalizeRole(role: unknown) {
  if (role === "vendor" || role === "admin") return role;
  return "user";
}

export async function GET() {
  const session = await getSession();
  if (!session?.sub) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }

  const db = await getAuthDb();
  const user = await db.collection("users").findOne({
    _id: new ObjectId(String(session.sub)),
  });

  if (!user) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  return NextResponse.json({
    user: {
      id: user._id.toString(),
      name: String(user.name || ""),
      email: String(user.email || ""),
      role: normalizeRole(user.role),
      profileImage: typeof user.profileImage === "string" ? user.profileImage : "",
      premium: user.premium === true,
    },
  });
}

export async function PATCH(request: Request) {
  try {
    const session = await getSession();
    if (!session?.sub) {
      return NextResponse.json({ error: "Please sign in." }, { status: 401 });
    }

    const body = await request.json();
    const db = await getAuthDb();
    const existing = await db.collection("users").findOne({
      _id: new ObjectId(String(session.sub)),
    });
    if (!existing) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const name = String(body.name || existing.name || "").trim();
    const profileImage = String(body.profileImage ?? existing.profileImage ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json({ error: "Name must be at least 2 characters." }, { status: 400 });
    }

    if (profileImage && !/^https?:\/\/|^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(profileImage)) {
      return NextResponse.json({ error: "Enter a valid HTTP image URL." }, { status: 400 });
    }

    const result = await db.collection("users").findOneAndUpdate(
      { _id: new ObjectId(String(session.sub)) },
      {
        $set: {
          name,
          profileImage,
          updatedAt: new Date(),
        },
      },
      { returnDocument: "after" },
    );

    if (!result) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    return NextResponse.json({
      user: {
        id: result._id.toString(),
        name,
        email: String(result.email),
        role: normalizeRole(result.role),
        profileImage,
        premium: result.premium === true,
      },
    });
  } catch (error) {
    console.error("Profile update failed:", error);
    return NextResponse.json({ error: "Unable to update profile." }, { status: 500 });
  }
}
