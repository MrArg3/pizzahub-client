import fs from "node:fs";
import { MongoClient, ObjectId } from "mongodb";

function readEnvironment() {
  const values = {};
  const lines = fs.readFileSync(".env.local", "utf8").split(/\r?\n/);

  for (const line of lines) {
    if (!line || line.startsWith("#")) continue;
    const separator = line.indexOf("=");
    if (separator === -1) continue;
    values[line.slice(0, separator)] = line.slice(separator + 1);
  }

  return values;
}

const environment = readEnvironment();
const mongoUri = environment.MONGODB_URI;
if (!mongoUri) {
  throw new Error("MONGODB_URI is missing.");
}

const client = new MongoClient(mongoUri);

try {
  await client.connect();
  const db = client.db(environment.MONGODB_DB || "pizzahub");
  const users = db.collection("users");
  const accounts = db.collection("accounts");
  const existingUsers = await users.find({}).toArray();
  let migratedUsers = 0;
  let createdAccounts = 0;

  for (const user of existingUsers) {
    const role = user.role === "customer" ? "user" : user.role;
    const premium =
      typeof user.premium === "boolean"
        ? user.premium
        : user.plan === "premium";
    const update = {
      $set: {
        role:
          role === "user" || role === "vendor" || role === "admin"
            ? role
            : "user",
        premium,
        emailVerified:
          typeof user.emailVerified === "boolean"
            ? user.emailVerified
            : false,
        updatedAt: new Date(),
      },
    };

    await users.updateOne({ _id: user._id }, update);
    migratedUsers += 1;

    if (typeof user.passwordHash !== "string") continue;

    const accountResult = await accounts.updateOne(
      {
        providerId: "credential",
        accountId: user.email,
      },
      {
        $setOnInsert: {
          _id: new ObjectId(),
          accountId: user.email,
          providerId: "credential",
          userId: user._id,
          passwordHash: user.passwordHash,
          createdAt: user.createdAt || new Date(),
          updatedAt: new Date(),
        },
      },
      { upsert: true },
    );

    if (accountResult.upsertedCount) createdAccounts += 1;
  }

  console.log(
    `Migrated ${migratedUsers} users; created ${createdAccounts} credential accounts.`,
  );
} finally {
  await client.close();
}
