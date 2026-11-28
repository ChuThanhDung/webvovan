import fs from "node:fs";
import path from "node:path";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const safeSlug = slug.replace(/[^a-zA-Z0-9_-]/g, "");
  const htmlPath = path.join(
    process.cwd(),
    "docs",
    "research",
    "locketgold",
    "pages",
    "blog",
    `${safeSlug}.html`
  );

  if (!fs.existsSync(htmlPath)) {
    return new Response("Not Found", { status: 404 });
  }

  const html = fs.readFileSync(htmlPath, "utf8");
  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  });
}
