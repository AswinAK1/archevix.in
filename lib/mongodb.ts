import { MongoClient } from "mongodb";

const globalForMongo = globalThis as unknown as {
  _archevixMongoClient?: Promise<MongoClient>;
};

export function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not configured");
  }

  if (!globalForMongo._archevixMongoClient) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
    });
    globalForMongo._archevixMongoClient = client
      .connect()
      .catch((error) => {
        globalForMongo._archevixMongoClient = undefined;
        throw error;
      });
  }

  return globalForMongo._archevixMongoClient;
}

export async function getDb() {
  const client = await getMongoClient();
  return client.db(process.env.MONGODB_DB || "archevix");
}
