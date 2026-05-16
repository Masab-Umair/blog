import fs from "fs";
import path from "path";

export async function GET() {
  const dirPath = path.join(process.cwd(), "blogdata");

  try {
    // Get all filenames inside /blogdata folder
    const files = fs.readdirSync(dirPath);

    // Read each file and parse JSON
    const blogs = files.map((filename) => {
      const filePath = path.join(dirPath, filename);
      const fileData = fs.readFileSync(filePath, "utf-8");
      const blog = JSON.parse(fileData);
      return blog;
    });

    return new Response(JSON.stringify(blogs), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Error reading blog files:", error);
    return new Response(
      JSON.stringify({ error: "Failed to load blogs" }),
      { status: 500 }
    );
  }
}
