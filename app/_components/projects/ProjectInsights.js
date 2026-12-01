"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { urlFor } from "@/lib/sanity";

// "Einblicke": höchstens drei ausgewählte Medien pro Referenz, jeweils mit kurzer Erklärung.
// Bilder werden unbeschnitten gezeigt; Handy-Screenshots (Hochformat) stehen nebeneinander.
const MAX_ITEMS = 3;

const isPortrait = (img) => (img?.dims?.aspectRatio ?? 1.6) < 1;
const isVideoFile = (url) => /\.(mp4|webm)(\?|$)/i.test(url || "");

function Caption({ text }) {
  if (!text) return null;
  return (
    <figcaption className="text-sm mt-3 leading-relaxed" style={{ color: "var(--muted)" }}>
      {text}
    </figcaption>
  );
}

export default function ProjectInsights({ images, video }) {
  const locale = useLocale();
  const t = useTranslations("projectDetail");
  const [zoom, setZoom] = useState(null);

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e) => e.key === "Escape" && setZoom(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [zoom]);

  const hasVideoFile = isVideoFile(video?.url);
  const slots = MAX_ITEMS - (hasVideoFile ? 1 : 0);
  const shown = (images || []).filter((img) => img?.asset).slice(0, slots);
  if (!shown.length && !video?.url) return null;

  const alt = (img) => img.alt?.[locale] || img.alt?.de || "";
  const caption = (img) => img.caption?.[locale] || img.caption?.de || "";

  // Hochformat-Bilder zu einer Reihe zusammenfassen, Querformat einzeln
  const groups = [];
  for (const img of shown) {
    const last = groups[groups.length - 1];
    if (isPortrait(img) && last?.portrait) last.items.push(img);
    else groups.push({ portrait: isPortrait(img), items: [img] });
  }

  const zoomButton = (img, sizes, width, height) => (
    <button
      type="button"
      onClick={() => setZoom(img)}
      className="block w-full overflow-hidden rounded-lg border transition-opacity hover:opacity-90 cursor-zoom-in"
      style={{ borderColor: "var(--border)" }}
      aria-label={`${t("enlarge")}: ${alt(img)}`}
    >
      <Image
        src={urlFor(img).width(width).url()}
        alt={alt(img)}
        width={width}
        height={height}
        sizes={sizes}
        className="w-full h-auto"
      />
    </button>
  );

  return (
    <section className="pb-4" style={{ background: "var(--bg)" }}>
      <div className="mx-auto max-w-2xl px-6 space-y-10">
        <h2
          className="text-sm font-medium pb-2 border-b"
          style={{ color: "var(--muted)", borderColor: "var(--border)" }}
        >
          {t("insights")}
        </h2>

        {hasVideoFile && (
          <figure>
            <video
              src={video.url}
              poster={video.thumbnail?.asset ? urlFor(video.thumbnail).width(1600).url() : undefined}
              controls
              muted
              loop
              playsInline
              preload="none"
              className="w-full rounded-lg border"
              style={{ borderColor: "var(--border)" }}
            />
            <Caption text={video.caption?.[locale] || video.caption?.de} />
          </figure>
        )}

        {groups.map((group, gi) =>
          group.portrait ? (
            <div key={gi} className={`grid gap-6 ${group.items.length > 1 ? "grid-cols-2" : "grid-cols-1 max-w-xs"}`}>
              {group.items.map((img) => (
                <figure key={img._key || img.asset._ref}>
                  {zoomButton(img, "(min-width: 640px) 320px, 50vw", 780, 1688)}
                  <Caption text={caption(img)} />
                </figure>
              ))}
            </div>
          ) : (
            <figure key={gi}>
              {zoomButton(group.items[0], "(min-width: 672px) 672px, 100vw", 1600, 1000)}
              <Caption text={caption(group.items[0])} />
            </figure>
          )
        )}

        {video?.url && !hasVideoFile && (
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-medium underline underline-offset-4 decoration-1 hover:text-[var(--accent)]"
            style={{ color: "var(--ink)" }}
          >
            {t("watchDemo")} ↗
          </a>
        )}
      </div>

      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt(zoom)}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
          style={{ background: "rgba(0, 0, 0, 0.92)" }}
          onClick={() => setZoom(null)}
        >
          <figure className="max-w-6xl w-full max-h-full flex flex-col items-center">
            <Image
              src={urlFor(zoom).width(2400).url()}
              alt={alt(zoom)}
              width={2400}
              height={1500}
              className="w-auto h-auto max-h-[82vh] object-contain"
            />
            {caption(zoom) && (
              <figcaption className="text-sm mt-4 text-center" style={{ color: "rgba(255,255,255,0.75)" }}>
                {caption(zoom)}
              </figcaption>
            )}
            <span className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.5)" }}>
              {t("close")} (Esc)
            </span>
          </figure>
        </div>
      )}
    </section>
  );
}
