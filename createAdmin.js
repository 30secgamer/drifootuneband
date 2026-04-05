import 'dotenv/config'; // must be first
import clientPromise from "./lib/mongodb.js"; // MongoDB helper
import bcrypt from "bcryptjs";

async function createAdmin() {
  const client = await clientPromise;
  const db = client.db("drifootune"); // your DB name

  const email = "drifootune@gmail.com"; // new admin email
  const password = "drifootune123"; // new admin password

  const hashedPassword = await bcrypt.hash(password, 10);

  const existing = await db.collection("admins").findOne({ email });
  if (existing) {
    console.log("Admin already exists!");
    process.exit(0);
  }

  await db.collection("admins").insertOne({
    email,
    password: hashedPassword,
    createdAt: new Date(),
  });

  console.log("✅ Admin created successfully!");
  process.exit(0);
}

createAdmin();