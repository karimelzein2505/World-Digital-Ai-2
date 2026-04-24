import { MongoClient, type Db, type Collection } from "mongodb";
import { logger } from "./logger.js";

let client: MongoClient | null = null;
let _db: Db | null = null;

export async function connectMongo(): Promise<Db> {
  if (_db) return _db;

  const uri = process.env["MONGODB_URI"];
  if (!uri) {
    throw new Error("MONGODB_URI is not configured");
  }

  client = new MongoClient(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 10000,
  });

  await client.connect();
  _db = client.db();
  logger.info("MongoDB connected");
  return _db;
}

export function getDb(): Db {
  if (!_db) throw new Error("MongoDB not connected — call connectMongo() first");
  return _db;
}

export function getCollection<T extends object>(name: string): Collection<T> {
  return getDb().collection<T>(name);
}

export async function closeMongo(): Promise<void> {
  if (client) {
    await client.close();
    client = null;
    _db = null;
  }
}

export async function pingMongo(): Promise<boolean> {
  try {
    const uri = process.env["MONGODB_URI"];
    if (!uri) return false;

    const testClient = new MongoClient(uri, { serverSelectionTimeoutMS: 4000 });
    await testClient.connect();
    await testClient.db().admin().ping();
    await testClient.close();
    return true;
  } catch {
    return false;
  }
}
