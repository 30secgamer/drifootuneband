import fs from "fs";
import path from "path";

const MEDIA_FILE = path.join(process.cwd(), "media.json"); // store media data in JSON

export async function GET() {
  try {
    if (!fs.existsSync(MEDIA_FILE)) {
      fs.writeFileSync(MEDIA_FILE, JSON.stringify([]));
    }
    const data = fs.readFileSync(MEDIA_FILE, "utf-8");
    const media = JSON.parse(data);
    return new Response(JSON.stringify(media), { status: 200, headers: { "Content-Type": "application/json" } });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}

export async function POST(req) {
  try {
    const formData = await req.formData();
    const type = formData.get("type");
    const title = formData.get("title");
    const desc = formData.get("desc");
    const file = formData.get("file"); // file is a File object

    // Save file to public/uploads
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    const fileName = `${Date.now()}_${file.name}`;
    const filePath = path.join(uploadDir, fileName);
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(filePath, buffer);

    // Add new media to JSON
    let media = [];
    if (fs.existsSync(MEDIA_FILE)) {
      media = JSON.parse(fs.readFileSync(MEDIA_FILE, "utf-8"));
    }

    const newMedia = {
      _id: Date.now().toString(),
      type,
      src: `/uploads/${fileName}`,
      title,
      desc,
    };

    media.unshift(newMedia); // add to start
    fs.writeFileSync(MEDIA_FILE, JSON.stringify(media, null, 2));

    return new Response(JSON.stringify(newMedia), { status: 200, headers: { "Content-Type": "application/json" } });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}