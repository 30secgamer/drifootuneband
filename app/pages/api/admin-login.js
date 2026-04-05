import clientPromise from "../../lib/mongodb.js";
import bcrypt from "bcryptjs";

export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).end("Method Not Allowed");

  const { email, password } = req.body;

  try {
    const client = await clientPromise;
    const db = client.db("drifootune"); // your DB name

    const admin = await db.collection("admins").findOne({ email });
    if (!admin)
      return res.status(401).json({ message: "Invalid credentials" });

    const isValid = await bcrypt.compare(password, admin.password);
    if (!isValid)
      return res.status(401).json({ message: "Invalid credentials" });

    // Login success
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
}