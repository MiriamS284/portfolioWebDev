/**
 * Referenzen (Projekte) als Entwürfe in Sanity anlegen bzw. überarbeiten
 *
 * Usage:
 *   node scripts/seed-projects.mjs --dry-run      # Vorschau ohne Schreiben
 *   node scripts/seed-projects.mjs                # Entwürfe anlegen/aktualisieren
 *   node scripts/seed-projects.mjs --only=slug    # nur einen Beitrag
 *
 * Quelle: docs/relaunch/projects.md
 * Bestehende Projekte: Logo, Titelbild, Galerie, Links bleiben erhalten, Texte werden ersetzt.
 * Requires SANITY_API_TOKEN in .env.local (never commit this token!)
 */

import { createClient } from "@sanity/client";
import { generateKey, markdownToPortableText } from "./lib/markdown-to-portable-text.mjs";
import { existsSync, readFileSync } from "fs";
import { basename, dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Load .env.local manually (no dotenv dependency needed)
function loadEnv(filePath) {
  try {
    const content = readFileSync(filePath, "utf-8");
    for (const line of content.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIndex = trimmed.indexOf("=");
      if (eqIndex === -1) continue;
      const key = trimmed.slice(0, eqIndex).trim();
      let value = trimmed.slice(eqIndex + 1).trim();
      if ((value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  } catch {
    // File not found is OK in dry-run mode
  }
}

loadEnv(join(__dirname, "..", ".env.local"));

const DRY_RUN = process.argv.includes("--dry-run");
const ONLY_SLUG = process.argv.find(a => a.startsWith("--only="))?.slice(7);

// ─── Sanity Client ───────────────────────────────────────────────────────────

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

const LANGS = ["de", "en"];
const TEXT_FIELDS = ["title", "tagline", "role", "teamSize", "description", "features", "challenges", "results", "learnings", "gallery", "architecture", "highlights"];
// Bildpfade (logo, cover, gallery) sind relativ zu docs/
const DOCS = join(__dirname, "..", "docs");
const MAX_GALLERY = 3;
const list = (v) => (v || "").split(",").map((s) => s.trim()).filter(Boolean);

// ─── Markdown einlesen ───────────────────────────────────────────────────────

function parseProjects(markdown) {
  return markdown
    .split(/^# Project \d+\s*$/m)
    .slice(1)
    .map((chunk) => {
      const head = chunk.split(/^## /m)[0];
      const meta = Object.fromEntries(
        [...head.matchAll(/^([a-zA-Z]+):\s*(.*)$/gm)].map((m) => [m[1], m[2].trim()])
      );
      if (!meta.id || !meta.slug) throw new Error("Project without id or slug");

      const fields = {};
      const parts = chunk.split(new RegExp(`^## (${TEXT_FIELDS.join("|")})\\.(de|en)\\s*$`, "m"));
      for (let i = 1; i < parts.length; i += 3) {
        fields[parts[i]] ??= {};
        fields[parts[i]][parts[i + 1]] = parts[i + 2].replace(/\n---\s*$/, "").trim();
      }
      for (const f of ["title", "tagline", "description"])
        for (const l of LANGS)
          if (!fields[f]?.[l]) throw new Error(`${meta.slug}: missing ${f}.${l}`);
      if (list(meta.stack).length > 5) throw new Error(`${meta.slug}: stack has more than 5 entries`);
      // Grenzen aus dem Sanity-Schema (project.js), damit das Studio keine Fehler zeigt
      if (fields.gallery) {
        const g = galleryRows(fields);
        if (g.length > MAX_GALLERY) throw new Error(`${meta.slug}: more than ${MAX_GALLERY} gallery images`);
        for (const row of g) if (!existsSync(join(DOCS, row.path))) throw new Error(`${meta.slug}: image not found: ${row.path}`);
      }
      for (const f of ["logo", "cover"])
        if (meta[f] && !existsSync(join(DOCS, meta[f]))) throw new Error(`${meta.slug}: ${f} not found: ${meta[f]}`);
      for (const l of LANGS) {
        if (fields.tagline[l].length > 80)
          throw new Error(`${meta.slug}: tagline.${l} longer than 80 characters (${fields.tagline[l].length})`);
      }
      return { meta, fields };
    });
}

const projects = parseProjects(
  readFileSync(join(__dirname, "..", "docs", "relaunch", "projects.md"), "utf8")
);

// ─── Sanity-Felder bauen ─────────────────────────────────────────────────────

function perLang(fields, name, fn = (v) => v) {
  if (!fields[name]) return undefined;
  return Object.fromEntries(LANGS.map((l) => [l, fn(fields[name][l] || "")]));
}

function features(fields) {
  if (!fields.features) return undefined;
  const rows = LANGS.map((l) =>
    (fields.features[l] || "").split("\n").map((r) => r.trim()).filter(Boolean).map((r) => r.split("::").map((s) => s.trim()))
  );
  if (rows[0].length !== rows[1].length) throw new Error("features: DE and EN need the same number of lines");
  return rows[0].map(([titleDe, descDe], i) => ({
    _key: generateKey(),
    feature: { de: titleDe, en: rows[1][i][0] },
    description: { de: descDe || "", en: rows[1][i][1] || "" },
  }));
}

// gallery.de / gallery.en: je Zeile "pfad :: Alt-Text :: Bildunterschrift" (gleiche Reihenfolge)
function galleryRows(fields) {
  const rows = LANGS.map((l) =>
    (fields.gallery[l] || "").split("\n").map((r) => r.trim()).filter(Boolean).map((r) => r.split("::").map((x) => x.trim()))
  );
  if (rows[0].length !== rows[1].length) throw new Error("gallery: DE and EN need the same number of lines");
  return rows[0].map(([path, altDe, capDe], i) => ({
    path,
    alt: { de: altDe || "", en: rows[1][i][1] || "" },
    caption: { de: capDe || "", en: rows[1][i][2] || "" },
  }));
}

const uploaded = new Map();
async function upload(path) {
  const file = join(DOCS, path);
  if (!uploaded.has(file)) {
    const asset = await client.assets.upload("image", readFileSync(file), { filename: basename(file) });
    uploaded.set(file, asset._id);
  }
  return { _type: "reference", _ref: uploaded.get(file) };
}

// Logo, Titelbild und Einblicke hochladen (nur wenn in projects.md angegeben)
async function mediaFields({ meta, fields }) {
  const out = {};
  const alt = { de: fields.title.de, en: fields.title.en };
  if (meta.logo) out.logo = { _type: "image", asset: await upload(meta.logo), alt };
  if (meta.cover) out.coverImage = { _type: "image", asset: await upload(meta.cover), alt };
  if (fields.gallery) {
    out.images = [];
    for (const row of galleryRows(fields))
      out.images.push({ _type: "image", _key: generateKey(), asset: await upload(row.path), alt: row.alt, caption: row.caption });
  }
  return out;
}

function textFields({ meta, fields }) {
  const out = {
    title: perLang(fields, "title"),
    slug: { _type: "slug", current: meta.slug },
    tagline: perLang(fields, "tagline"),
    role: perLang(fields, "role"),
    teamSize: perLang(fields, "teamSize"),
    description: perLang(fields, "description", markdownToPortableText),
    features: features(fields),
    challenges: perLang(fields, "challenges", markdownToPortableText),
    results: perLang(fields, "results"),
    learnings: perLang(fields, "learnings", (v) =>
      v.split("\n").map((s) => s.replace(/^-\s*/, "").trim()).filter(Boolean)
    ),
    architecture: perLang(fields, "architecture"),
    highlights: perLang(fields, "highlights", (v) =>
      v.split("\n").map((s) => s.replace(/^-\s*/, "").trim()).filter(Boolean)
    ),
    stack: list(meta.stack),
    technologies: list(meta.technologies),
    year: meta.year ? Number(meta.year) : undefined,
    order: meta.order ? Number(meta.order) : undefined,
    projectType: meta.projectType || undefined,
    status: meta.status || undefined,
    mediaType: meta.mediaType || undefined,
    // Case Studies werden per Seed mit der ID = Slug angelegt
    caseStudy: meta.caseStudy
      ? { _type: "reference", _ref: meta.caseStudy, _weak: true, _strengthenOnPublish: { type: "blogPost" } }
      : undefined,
  };
  if (meta.live || meta.github || meta.demo)
    // nur gesetzte Links übernehmen, damit vorhandene Links aus dem Studio erhalten bleiben
    out.links = Object.fromEntries(["live", "github", "demo"].filter((k) => meta[k]).map((k) => [k, meta[k]]));
  return Object.fromEntries(Object.entries(out).filter(([, v]) => v !== undefined));
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  let selected = projects;
  if (ONLY_SLUG) {
    selected = projects.filter((p) => p.meta.slug === ONLY_SLUG);
    if (!selected.length) {
      console.error(`No project found with slug: ${ONLY_SLUG}`);
      process.exit(1);
    }
  }

  console.log(`\n📁 ${selected.length} Referenz${selected.length === 1 ? "" : "en"}`);
  console.log(`Mode: ${DRY_RUN ? "DRY RUN (no changes)" : "LIVE (will create drafts)"}\n`);
  for (const p of selected) {
    const f = textFields(p);
    console.log(`─ ${p.meta.slug} (${p.meta.id})`);
    console.log(`  ${f.title.de}`);
    const media = [p.meta.logo && "Logo", p.meta.cover && "Titelbild", p.fields.gallery && `${galleryRows(p.fields).length} Einblicke`].filter(Boolean);
    if (media.length) console.log(`  Medien: ${media.join(", ")}`);
    console.log(`  Funktionen: ${f.features?.length || 0} · Learnings: ${f.learnings?.de.length || 0} · Case Study: ${p.meta.caseStudy || "–"}`);
  }

  if (DRY_RUN) {
    console.log("\n🔍 DRY RUN complete. Run without --dry-run to create drafts.\n");
    return;
  }
  if (!process.env.SANITY_API_TOKEN) {
    console.error("Missing SANITY_API_TOKEN in .env.local (required for write)");
    process.exit(1);
  }

  const transaction = client.transaction();
  for (const p of selected) {
    const id = p.meta.id;
    // Vorhandenen Stand übernehmen (Entwurf vor veröffentlicht), damit Bilder und Links bleiben
    const existing = await client.fetch(`*[_id in [$draft, $published]] | order(_updatedAt desc)[0]`, {
      draft: `drafts.${id}`,
      published: id,
    });
    const base = existing
      ? Object.fromEntries(Object.entries(existing).filter(([k]) => !k.startsWith("_") || k === "_type"))
      : { _type: "project", featured: false };
    // "Dauer" war nur englisch gepflegt; ohne Angabe wird das Feld nicht angezeigt
    delete base.duration;
    // Felder, die bewusst geleert werden (z. B. alte Texte mit unbelegten Angaben)
    for (const f of list(p.meta.clear)) delete base[f];
    const doc = { ...base, ...textFields(p), ...(await mediaFields(p)), _id: `drafts.${id}`, _type: "project" };
    if (existing?.links && doc.links) doc.links = { ...existing.links, ...doc.links };
    transaction.createOrReplace(doc);
  }
  const result = await transaction.commit();
  if (uploaded.size) console.log(`🖼  ${uploaded.size} Bilder hochgeladen`);
  console.log(`\n✅ ${result.results.length} Entwürfe angelegt. Im Studio prüfen und veröffentlichen.\n`);
}

main().catch((err) => {
  console.error("❌", err.message);
  process.exit(1);
});
