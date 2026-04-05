import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import clientPromise from "../../../lib/mongodb.js";

// GET: fetch artists
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("drifootune");
    const artists = await db.collection("artists").find({}).toArray();
    return NextResponse.json(artists);
  } catch (err) {
    return NextResponse.json({ message: "Failed to fetch artists", error: err.message }, { status: 500 });
  }
}

// POST: add artist with uploaded image
export async function POST(req) {
  try {
    const formData = await req.formData();
    const name = formData.get("name");
    const instrument = formData.get("instrument");
    const desc = formData.get("desc");
    const imageFile = formData.get("image"); // File object

    if (!name || !instrument || !desc || !imageFile) {
      return NextResponse.json({ message: "All fields are required" }, { status: 400 });
    }

    // Save uploaded file to public/uploads
    const uploadsDir = path.join(process.cwd(), "public/uploads");
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

    const filePath = path.join(uploadsDir, imageFile.name);
    const arrayBuffer = await imageFile.arrayBuffer();
    fs.writeFileSync(filePath, Buffer.from(arrayBuffer));

    const client = await clientPromise;
    const db = client.db("drifootune");

    const result = await db.collection("artists").insertOne({
      name,
      instrument,
      desc,
      image: "/uploads/" + imageFile.name,
    });

    return NextResponse.json({ success: true, artistId: result.insertedId });
  } catch (err) {
    return NextResponse.json({ message: "Failed to add artist", error: err.message }, { status: 500 });
  }
}
