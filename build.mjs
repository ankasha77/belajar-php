// Build step for the Belajar PHP public app.
// Substitutes the Supabase URL and publishable (anon) key from Vercel
// environment variables into a copy of app/index.html and writes the
// result to dist/index.html. Fails loudly when either variable is
// missing, so a deployment can never silently ship the placeholders.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_ANON_KEY;
if (!url || !key) {
  console.error("Missing SUPABASE_URL and/or SUPABASE_ANON_KEY environment variables.");
  process.exit(1);
}
const input = readFileSync(new URL("./app/index.html", import.meta.url), "utf8");
const output = input
  .replaceAll("__SUPABASE_URL__", url)
  .replaceAll("__SUPABASE_ANON_KEY__", key);
if (output.includes("__SUPABASE_URL__") || output.includes("__SUPABASE_ANON_KEY__")) {
  console.error("Placeholder substitution incomplete.");
  process.exit(1);
}
mkdirSync(new URL("./dist", import.meta.url), { recursive: true });
writeFileSync(new URL("./dist/index.html", import.meta.url), output);
console.log("Built dist/index.html with Supabase URL from environment.");
