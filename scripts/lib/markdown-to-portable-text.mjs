// Gemeinsamer Markdown → Portable-Text-Umwandler für die Seed-Skripte.
// Unterstützt: ### (H2), - (Aufzählung), 1. (nummeriert), > (Zitat), ``` (Code),
// ![Alt](pfad "Bildunterschrift") (Bild, wird mit uploadImages hochgeladen), Absätze.
import { randomUUID } from "crypto";
import { readFileSync } from "fs";
import { basename, resolve } from "path";

const IMAGE_LINE = /^!\[(.*?)\]\((\S+?)(?:\s+"(.*)")?\)\s*$/;

export function generateKey() {
  return randomUUID().replace(/-/g, "").slice(0, 12);
}

export function markdownToPortableText(markdown) {
  const blocks = [];
  const lines = markdown.split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === "") {
      i++;
      continue;
    }

    // H2 heading (### in source becomes H2 in Sanity)
    if (line.startsWith("### ")) {
      blocks.push({
        _type: "block",
        _key: generateKey(),
        style: "h2",
        markDefs: [],
        children: [{ _type: "span", _key: generateKey(), text: line.slice(4).trim(), marks: [] }],
      });
      i++;
      continue;
    }

    // Code block
    if (line.startsWith("```")) {
      const language = line.slice(3).trim() || "text";
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push({ _type: "code", _key: generateKey(), language, code: codeLines.join("\n") });
      i++;
      continue;
    }

    // Bullet list
    if (line.startsWith("- ")) {
      while (i < lines.length && lines[i].startsWith("- ")) {
        blocks.push({
          _type: "block",
          _key: generateKey(),
          style: "normal",
          listItem: "bullet",
          level: 1,
          markDefs: [],
          children: [{ _type: "span", _key: generateKey(), text: lines[i].slice(2).trim(), marks: [] }],
        });
        i++;
      }
      continue;
    }

    // Numbered list
    if (/^\d+\.\s/.test(line)) {
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        blocks.push({
          _type: "block",
          _key: generateKey(),
          style: "normal",
          listItem: "number",
          level: 1,
          markDefs: [],
          children: [{ _type: "span", _key: generateKey(), text: lines[i].replace(/^\d+\.\s/, "").trim(), marks: [] }],
        });
        i++;
      }
      continue;
    }

    // Image (wird beim Einspielen hochgeladen)
    const img = line.match(IMAGE_LINE);
    if (img) {
      blocks.push({
        _type: "image",
        _key: generateKey(),
        _upload: img[2],
        alt: img[1],
        ...(img[3] ? { caption: img[3] } : {}),
      });
      i++;
      continue;
    }

    // Blockquote
    if (line.startsWith("> ")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].startsWith("> ")) {
        quoteLines.push(lines[i].slice(2).trim());
        i++;
      }
      blocks.push({
        _type: "block",
        _key: generateKey(),
        style: "blockquote",
        markDefs: [],
        children: [{ _type: "span", _key: generateKey(), text: quoteLines.join(" "), marks: [] }],
      });
      continue;
    }

    // Regular paragraph
    const paragraphLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !lines[i].startsWith("### ") &&
      !lines[i].startsWith("```") &&
      !lines[i].startsWith("- ") &&
      !lines[i].startsWith("> ") &&
      !IMAGE_LINE.test(lines[i]) &&
      !/^\d+\.\s/.test(lines[i])
    ) {
      paragraphLines.push(lines[i]);
      i++;
    }

    if (paragraphLines.length > 0) {
      blocks.push({
        _type: "block",
        _key: generateKey(),
        style: "normal",
        markDefs: [],
        children: [{ _type: "span", _key: generateKey(), text: paragraphLines.join(" "), marks: [] }],
      });
    }
  }

  return blocks;
}

/**
 * Lädt Bilder aus Markdown-Bildzeilen zu Sanity hoch und ersetzt sie durch Asset-Referenzen.
 * @param client  Sanity-Client mit Schreibrecht
 * @param blocks  Portable-Text-Blöcke (werden verändert)
 * @param baseDir Ordner, relativ zu dem die Bildpfade aufgelöst werden
 * @param cache   Map Pfad → Asset-ID, damit jedes Bild nur einmal hochgeladen wird
 */
export async function uploadImages(client, blocks, baseDir, cache = new Map()) {
  for (const block of blocks) {
    if (block._type !== "image" || !block._upload) continue;
    const file = resolve(baseDir, block._upload);
    if (!cache.has(file)) {
      const asset = await client.assets.upload("image", readFileSync(file), {
        filename: basename(file),
      });
      cache.set(file, asset._id);
    }
    block.asset = { _type: "reference", _ref: cache.get(file) };
    delete block._upload;
  }
  return blocks;
}

/** Bildpfade, die in den Blöcken vorkommen (für Dry-Run und Prüfung). */
export function imagePaths(blocks) {
  return blocks.filter((b) => b._type === "image" && b._upload).map((b) => b._upload);
}
