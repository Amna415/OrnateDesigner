
import { MongoClient, type Db, type Collection, type Document } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "ornate";

if (!uri) {
  throw new Error("MONGODB_URI is missing. Check your .env.local file.");
}

const globalForMongo = globalThis as typeof globalThis & {
  __mongoClientPromise?: Promise<MongoClient>;
};

const client =
  globalForMongo.__mongoClientPromise
    ? undefined
    : new MongoClient(uri);

const clientPromise =
  globalForMongo.__mongoClientPromise ??
  client!.connect();

if (process.env.NODE_ENV !== "production") {
  globalForMongo.__mongoClientPromise = clientPromise;
}

export async function connectDB(): Promise<Db> {
  const connectedClient = await clientPromise;
  const database = connectedClient.db(dbName);

  console.log(`[MongoDB] Connected to database: ${database.databaseName}`);

  return database;
}

export async function getCollection<T extends Document = Document>(
  name: string
): Promise<Collection<T>> {
  const database = await connectDB();
  return database.collection<T>(name);
}
