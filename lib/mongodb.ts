
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please add MONGODB_URI to your environment variables");
}

// const globalForMongo = globalThis as typeof globalThis & {
//   mongoClient?: MongoClient;
// };

 export const client = new MongoClient(uri, {
  maxPoolSize: 10,
});
// globalForMongo.mongoClient = client;
const clientPromise= client.connect()

export const db = (await clientPromise).db("gearloop");


