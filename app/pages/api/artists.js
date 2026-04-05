import clientPromise from "../../lib/mongodb.js";

export default async function handler(req, res) {
  const client = await clientPromise;
  const db = client.db("drifootune");

  if (req.method === "GET") {
    try {
      const artists = await db.collection("artists").find({}).toArray();
      res.status(200).json(artists);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch artists", error: err.message });
    }
  } else if (req.method === "POST") {
    try {
      const { name, instrument, image, desc } = req.body;
      if (!name || !instrument || !image || !desc) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const result = await db.collection("artists").insertOne({ name, instrument, image, desc });
      res.status(201).json({ success: true, artistId: result.insertedId });
    } catch (err) {
      res.status(500).json({ message: "Failed to add artist", error: err.message });
    }
  } else {
    res.status(405).end("Method Not Allowed");
  }
}