import clientPromise from "../../../lib/mongodb.js";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    const client = await clientPromise;
    const db = client.db("drifootune");

    const admin = await db.collection("admins").findOne({ email });
    if (!admin)
      return new Response(JSON.stringify({ message: "Invalid credentials" }), { status: 401 });

    const isValid = await bcrypt.compare(password, admin.password);
    if (!isValid)
      return new Response(JSON.stringify({ message: "Invalid credentials" }), { status: 401 });

    // Simple token (for demo). Later you can replace with JWT
    const token = "admin-auth-token";

    return new Response(JSON.stringify({ success: true, token }), { status: 200 });
  } catch (err) {
    console.error(err);
    return new Response(
      JSON.stringify({ message: "Server error", error: err.message }),
      { status: 500 }
    );
  }
}