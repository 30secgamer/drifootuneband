import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb.js";
import { ObjectId } from "mongodb";
import fs from "fs";
import path from "path";

export async function DELETE(req, { params }) {
  try {
      const { id } = await params; // ✅ FIX HERE

    const client = await clientPromise;
    const db = client.db("drifootune");

    const artist = await db.collection("artists").findOne({
      _id: new ObjectId(id),
    });

    if (!artist) {
      return NextResponse.json({ message: "Artist not found" }, { status: 404 });
    }

    // delete image
    if (artist.image) {
      const filePath = path.join(process.cwd(), "public", artist.image);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await db.collection("artists").deleteOne({
      _id: new ObjectId(id),
    });

    return NextResponse.json({ success: true });

  } catch (err) {
    return NextResponse.json(
      { message: "Delete failed", error: err.message },
      { status: 500 }
    );
  }
}