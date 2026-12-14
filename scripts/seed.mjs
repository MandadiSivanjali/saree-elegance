import { MongoClient } from "mongodb";
import fs from "fs";

const store = JSON.parse(fs.readFileSync("data/products.json", "utf8"));
const client = new MongoClient(process.env.MONGODB_URI);

await client.connect();
const products = client.db("saree_elegance").collection("products");
await products.deleteMany({});
await products.insertMany(store.products);
console.log(`Added ${store.products.length} products`);
await client.close();