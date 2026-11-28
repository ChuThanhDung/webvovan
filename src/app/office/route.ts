import fs from "node:fs";
import path from "node:path";

export async function GET() {
  const htmlPath = path.join(
    process.cwd(),
    "docs",
    "research",
    "locketgold",
    "office-embed.html"
  );
  const html = fs.readFileSync(htmlPath, "utf8");
  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}
