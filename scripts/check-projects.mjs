/**
 * Prüft, welche Referenzen (Typ project) in Sanity liegen – veröffentlicht und als Entwurf.
 * Nutzt dieselbe Verbindung wie seed-projects.mjs. Ändert nichts.
 * Aufruf: node scripts/check-projects.mjs
 */
import { createClient } from "@sanity/client";
import { readFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const KEYS = ["NEXT_PUBLIC_SANITY_PROJECT_ID", "NEXT_PUBLIC_SANITY_DATASET", "SANITY_API_TOKEN"];
const fromShell = KEYS.filter((k) => process.env[k]);

// .env.local wie im Seed-Skript laden (Shell-Variablen haben Vorrang)
const fileEnv = {};
for (const line of readFileSync(join(__dirname, "..", ".env.local"), "utf-8").split("\n")) {
  const t = line.trim();
  if (!t || t.startsWith("#") || !t.includes("=")) continue;
  const i = t.indexOf("=");
  fileEnv[t.slice(0, i).trim()] = t.slice(i + 1).trim().replace(/^["']|["']$/g, "");
}
for (const [k, v] of Object.entries(fileEnv)) if (!process.env[k]) process.env[k] = v;

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
console.log(`Verbindung: Projekt ${projectId}, Datensatz ${dataset}`);
if (fromShell.length) {
  console.log(`⚠️  Aus der Shell gesetzt (überschreibt .env.local): ${fromShell.join(", ")}`);
  for (const k of KEYS.slice(0, 2))
    if (process.env[k] !== fileEnv[k]) console.log(`   ${k}: Shell "${process.env[k]}" ≠ .env.local "${fileEnv[k]}"`);
  if (process.env.SANITY_API_TOKEN !== fileEnv.SANITY_API_TOKEN) console.log("   SANITY_API_TOKEN: Shell-Token ≠ Token aus .env.local");
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
  perspective: "raw",
});

const docs = await client.fetch(
  `*[_type == "project"] | order(_id){ _id, _updatedAt, "title": title.de, "logo": defined(logo.asset), "imgs": count(images) }`,
);
console.log(`\n${docs.length} Dokumente vom Typ project:`);
for (const d of docs)
  console.log(`  ${d._id.padEnd(55)} ${String(d.title).slice(0, 40).padEnd(40)} Logo:${d.logo ? "ja" : "nein"} Bilder:${d.imgs ?? 0}  ${d._updatedAt}`);
const drafts = docs.filter((d) => d._id.startsWith("drafts.")).length;
console.log(`\nEntwürfe: ${drafts} · veröffentlicht: ${docs.length - drafts}`);
