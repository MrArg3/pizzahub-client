import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwtVerify } from "jose";
import { cookies, headers } from "next/headers";
import { z } from "zod";
import { getAuthDb, getMongoClient } from "@/lib/mongodb";

const legacyCookieName = "pizzahub_session";

function normalizeRole(role: unknown) {
  if (role === "vendor" || role === "admin") return role;
  return "user";
}

function getLegacySecret() {
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret) {
    throw new Error("BETTER_AUTH_SECRET is missing.");
  }
  return new TextEncoder().encode(secret);
}

const mongoClient = await getMongoClient();
const authDb = await getAuthDb();
const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(authDb, {
    client: mongoClient,
    transaction: false,
  }),
  emailAndPassword: {
    enabled: true,
    password: {
      hash: async (password) => {
        const bcrypt = await import("bcryptjs");
        return bcrypt.hash(password, 12);
      },
      verify: async ({ hash, password }) => {
        const bcrypt = await import("bcryptjs");
        return bcrypt.compare(password, hash);
      },
    },
  },
  socialProviders:
    googleClientId && googleClientSecret
      ? {
          google: {
            clientId: googleClientId,
            clientSecret: googleClientSecret,
          },
        }
      : {},
  user: {
    modelName: "users",
    fields: {
      image: "profileImage",
    },
    additionalFields: {
      role: {
        type: "string",
        required: true,
        defaultValue: "user",
        input: true,
        validator: {
          input: z.enum(["user", "vendor"]),
        },
      },
      premium: {
        type: "boolean",
        required: true,
        defaultValue: false,
        input: false,
      },
    },
    validateUserInfo: ({ user }) => {
      if (
        user.role !== undefined &&
        user.role !== "user" &&
        user.role !== "vendor"
      ) {
        return {
          error: "invalid_signup_role",
          errorDescription: "Only user and vendor signup roles are allowed.",
        };
      }
    },
  },
  account: {
    modelName: "accounts",
    fields: {
      password: "passwordHash",
    },
  },
  session: {
    modelName: "sessions",
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const role = user.role;
          if (role !== undefined && role !== "user" && role !== "vendor") {
            return false;
          }
          return {
            data: {
              ...user,
              role: role ?? "user",
              premium: false,
            },
          };
        },
      },
      update: {
        before: async (user) => {
          const safeUser = { ...user };
          delete safeUser.role;
          delete safeUser.premium;
          return { data: safeUser };
        },
      },
    },
  },
});

async function getLegacySession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(legacyCookieName)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getLegacySecret());
    return {
      sub: String(payload.sub || ""),
      name: String(payload.name || ""),
      email: String(payload.email || ""),
      role: normalizeRole(payload.role),
      profileImage: String(payload.profileImage || ""),
      premium: false,
    };
  } catch {
    return null;
  }
}

export async function getSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    return {
      sub: session.user.id,
      name: session.user.name,
      email: session.user.email,
      role: normalizeRole(session.user.role),
      profileImage: session.user.image || "",
      premium: session.user.premium === true,
    };
  }

  return getLegacySession();
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(legacyCookieName);
}
