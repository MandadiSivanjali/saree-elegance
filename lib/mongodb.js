import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);

export default async function getDb() {
  await client.connect();
  return client.db("saree_elegance");
}