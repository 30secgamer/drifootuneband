import clientPromise from "../../../lib/mongodb.js";
import fs from "fs";
import path from "path";

// Helper: convert Request to FormData
async function parseForm(req) {
  const formData = await req.formData(); // Web API FormData
  const fields = {};
  const files = {};

  for (const [key, value] of formData.entries()) {
    if (value instanceof File) {
      files[key] = value;
    } else {
      fields[key] = value;
    }
  }

  return { fields, files };
}

// POST: Add new show
export async function POST(req) {
  try {
    const { fields, files } = await parseForm(req);
    const { title, date, time, desc } = fields; // <-- include time
    const posterFile = files.poster;

    if (!title || !date || !time || !desc || !posterFile) {
      return new Response(JSON.stringify({ error: "Missing fields" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    // Save uploaded file
    const uploadDir = path.join(process.cwd(), "public/uploads");
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    const posterPath = `/uploads/${posterFile.name}`;
    const fileData = Buffer.from(await posterFile.arrayBuffer());
    fs.writeFileSync(path.join(process.cwd(), "public", posterPath), fileData);

    // Insert into MongoDB
    const client = await clientPromise;
    const db = client.db("drifootune");
    const showsCollection = db.collection("shows");

    const result = await showsCollection.insertOne({
      title,
      date,
      time, // <-- store time
      desc,
      poster: posterPath,
    });

    return new Response(JSON.stringify({ showId: result.insertedId }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Failed to add show:", err);
    return new Response(JSON.stringify({ error: "Failed to add show" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

// GET: Fetch all shows
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("drifootune");
    const showsCollection = db.collection("shows");

    const shows = await showsCollection.find({}).sort({ date: 1, time: 1 }).toArray();

    return new Response(JSON.stringify(shows), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Failed to fetch shows:", err);
    return new Response(JSON.stringify({ error: "Failed to fetch shows" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}