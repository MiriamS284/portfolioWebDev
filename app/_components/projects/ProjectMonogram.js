// Kürzel für Referenzen ohne Logo (z. B. wenn keine Freigabe für das Kundenlogo besteht)
const SKIP = new Set(["für", "für", "einen", "eine", "ein", "der", "die", "das", "und", "a", "an", "the", "for", "and", "of", "&"]);

export function initials(title = "") {
  const words = title.split(/\s+/).filter((w) => w && !SKIP.has(w.toLowerCase()));
  return (words[0]?.[0] || "") + (words[1]?.[0] || "");
}

export default function ProjectMonogram({ title, className = "w-12 h-12 text-sm" }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center rounded-md border font-semibold uppercase tracking-wide ${className}`}
      style={{
        borderColor: "var(--border)",
        color: "var(--muted)",
        fontFamily: "var(--font-heading), sans-serif",
      }}
    >
      {initials(title)}
    </div>
  );
}
