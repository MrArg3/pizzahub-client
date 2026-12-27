import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getAuthDb } from "@/lib/mongodb";
import { createSession } from "@/lib/auth";

const MAX_PROFILE_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_PROFILE_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

type ImgBBResponse = {
  success?: boolean;
  data?: {
    url?: string;
    display_url?: string;
  };
};

async function uploadProfileImage(file: File) {
  const apiKey = process.env.IMGBB_API_KEY;
  if (!apiKey) {
    throw new Error("ImgBB configuration is missing.");
  }

  const uploadData = new FormData();
  uploadData.append("image", file, file.name);

  let response: Response;
  try {
    response = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        body: uploadData,
      },
    );
  } catch {
    throw new Error("ImgBB upload request failed.");
  }

  let data: ImgBBResponse;
  try {
    data = (await response.json()) as ImgBBResponse;
  } catch {
    throw new Error("ImgBB returned an invalid response.");
  }

  const imageUrl = data.data?.url || data.data?.display_url;
  if (!response.ok || !data.success || !imageUrl) {
    throw new Error("ImgBB rejected the profile image.");
  }

  return imageUrl;
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim().toLowerCase();
    const password = String(formData.get("password") || "");
    const role = formData.get("role") === "vendor" ? "vendor" : "customer";
    const profileImageEntry = formData.get("profileImage");

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters." }, { status: 400 });
    }

    let profileImage = "";
    if (profileImageEntry instanceof File && profileImageEntry.size > 0) {
      if (!ALLOWED_PROFILE_IMAGE_TYPES.has(profileImageEntry.type)) {
        return NextResponse.json(
          { error: "Profile image must be a JPEG, PNG, WebP, or GIF." },
          { status: 400 },
        );
      }
      if (profileImageEntry.size > MAX_PROFILE_IMAGE_SIZE) {
        return NextResponse.json(
          { error: "Profile image must be 5 MB or smaller." },
          { status: 400 },
        );
      }

      profileImage = await uploadProfileImage(profileImageEntry);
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
      profileImage,
      plan: "free",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await createSession({
      id: result.insertedId.toString(),
      name,
      email,
      role,
      profileImage,
    });

    return NextResponse.json({
      user: {
        id: result.insertedId.toString(),
        name,
        email,
        role,
        profileImage,
      },
    });
  } catch {
    console.error("Registration failed.");
    return NextResponse.json(
      { error: "Unable to create account. Please try again." },
      { status: 500 },
    );
  }
}
