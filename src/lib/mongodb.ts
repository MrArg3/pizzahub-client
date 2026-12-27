import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is missing. Add it to .env.local.");
}

const options = {};

declare global {
  var mongoClientPromise: Promise<MongoClient> | undefined;
}

const client = new MongoClient(uri, options);

const clientPromise =
  global.mongoClientPromise ?? client.connect().then((connectedClient) => connectedClient);

if (process.env.NODE_ENV !== "production") {
  global.mongoClientPromise = clientPromise;
}

export async function getAuthDb() {
  const mongoClient = await clientPromise;
  return mongoClient.db(process.env.MONGODB_DB || "pizzahub");
}

export async function getMongoClient() {
  return clientPromise;
}
