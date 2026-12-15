import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const cookieName = "pizzahub_session";

function getSecret() {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret) {
    throw new Error("BETTER_AUTH_SECRET is missing. Add it to .env.local.");
  }
  return new TextEncoder().encode(secret);
}

export async function createSession(user: {
  id: string;
  name: string;
  email: string;
  role: string;
  profileImage?: string;
}) {
  const token = await new SignJWT({
    name: user.name,
    email: user.email,
    role: user.role,
    profileImage: user.profileImage || "",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());

  const cookieStore = await cookies();
  cookieStore.set(cookieName, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(cookieName)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload;
  } catch {
    return null;
  }
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(cookieName);
}
