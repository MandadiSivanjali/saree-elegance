import { ObjectId } from "mongodb";
import { auth } from "../auth";
import getDb from "./mongodb";

// Returns the session if the logged-in user is an admin, otherwise null.
// It checks the database each time, not just the login cookie.
export default async function requireAdmin() {
  const session = await auth();
  const id = session?.user?.id;
  if (!id || !ObjectId.isValid(id)) return null;

  const db = await getDb();
  const user = await db
    .collection("users")
    .findOne({ _id: new ObjectId(id) }, { projection: { role: 1 } });

  return user?.role === "admin" ? session : null;
}