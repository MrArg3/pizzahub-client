import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { createSession, getSession } from "@/lib/auth";
import { getAuthDb } from "@/lib/mongodb";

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
      role:
        user.role === "vendor"
          ? "vendor"
          : user.role === "admin"
            ? "admin"
            : "customer",
      profileImage: typeof user.profileImage === "string" ? user.profileImage : "",
      plan: user.plan === "premium" ? "premium" : "free",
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

    if (body.plan !== undefined) {
      if (existing.role !== "vendor") {
        return NextResponse.json({ error: "Only vendor accounts can manage subscriptions." }, { status: 403 });
      }
      if (body.plan !== "free" && body.plan !== "premium") {
        return NextResponse.json({ error: "Invalid subscription plan." }, { status: 400 });
      }

      const updated = await db.collection("users").findOneAndUpdate(
        { _id: new ObjectId(String(session.sub)) },
        {
          $set: {
            plan: body.plan,
            updatedAt: new Date(),
          },
        },
        { returnDocument: "after" },
      );
      if (!updated) {
        return NextResponse.json({ error: "User not found." }, { status: 404 });
      }

      return NextResponse.json({
        user: {
          id: updated._id.toString(),
          name: String(updated.name || ""),
          email: String(updated.email || ""),
          role: updated.role === "vendor" ? "vendor" : "customer",
          profileImage: typeof updated.profileImage === "string" ? updated.profileImage : "",
          plan: updated.plan === "premium" ? "premium" : "free",
        },
      });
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

    const role =
      result.role === "vendor"
        ? "vendor"
        : result.role === "admin"
          ? "admin"
          : "customer";
    await createSession({
      id: result._id.toString(),
      name,
      email: String(result.email),
      role,
      profileImage,
    });

    return NextResponse.json({
      user: {
        id: result._id.toString(),
        name,
        email: String(result.email),
        role,
        profileImage,
        plan: result.plan === "premium" ? "premium" : "free",
      },
    });
  } catch (error) {
    console.error("Profile update failed:", error);
    return NextResponse.json({ error: "Unable to update profile." }, { status: 500 });
  }
}
