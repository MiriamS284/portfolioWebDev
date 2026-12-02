"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { urlFor } from "@/lib/sanity";
import Breadcrumb from "@/app/_components/shared/Breadcrumb";
import ProjectMonogram from "./ProjectMonogram";

export default function ProjectHero({ project }) {
  const locale = useLocale();
  const t = useTranslations("projectDetail");

  return (
    <section className="py-20 md:py-32" style={{ background: "var(--bg)" }}>
      <div className="mx-auto max-w-2xl px-6">
        <Breadcrumb
          section="projects"
          title={project.title?.[locale] || project.title?.de}
        />

        {project.logo?.asset ? (
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-8 group cursor-pointer">
            <Image
              src={urlFor(project.logo).width(192).height(192).url()}
              alt={`${project.title?.[locale] || project.title?.de} Logo`}
              fill
              className="object-contain grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110 logo-adaptive"
              priority
            />
          </div>
        ) : (
          <ProjectMonogram
            title={project.title?.[locale] || project.title?.de}
            className="w-20 h-20 sm:w-24 sm:h-24 mb-8 text-xl"
          />
        )}

        <h1
          className="text-2xl font-semibold mb-3"
          style={{ color: "var(--ink)" }}
        >
          {project.title?.[locale] || project.title?.de}
        </h1>

        {project.tagline?.[locale] && (
          <p
            className="text-base leading-relaxed mb-8"
            style={{ color: "var(--muted)" }}
          >
            {project.tagline[locale]}
          </p>
        )}

        <div
          className="flex flex-wrap gap-6 text-sm mb-8 pb-8 border-b"
          style={{ color: "var(--muted)", borderColor: "var(--border)" }}
        >
          {project.role?.[locale] && (
            <div>
              <span style={{ opacity: 0.6 }}>{t("role")}: </span>
              <span>{project.role[locale]}</span>
            </div>
          )}
          {project.year && (
            <div>
              <span style={{ opacity: 0.6 }}>{t("year")}: </span>
              <span>{project.year}</span>
            </div>
          )}
          {project.duration && (
            <div>
              <span style={{ opacity: 0.6 }}>{t("duration")}: </span>
              <span>{project.duration}</span>
            </div>
          )}
        </div>

        {(project.links?.live ||
          project.links?.github ||
          project.links?.demo) && (
          <div className="flex flex-wrap gap-6 mb-8 text-sm">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)] transition-colors"
                style={{ color: "var(--ink)" }}
              >
                {t("liveWebsite")} →
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)] transition-colors"
                style={{ color: "var(--muted)" }}
              >
                GitHub →
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)] transition-colors"
                style={{ color: "var(--muted)" }}
              >
                {t("demo")} →
              </a>
            )}
          </div>
        )}

        <ArchitectureBlock project={project} locale={locale} />
      </div>
    </section>
  );
}

function ArchitectureBlock({ project, locale }) {
  const t = useTranslations("projectDetail");
  const pick = (v) => v?.[locale] || v?.de;
  const architecture = pick(project.architecture);
  const highlights = pick(project.highlights) || [];
  if (!architecture && highlights.length === 0) return null;

  return (
    <div className="space-y-6">
      {architecture && (
        <div>
          <h2
            className="text-sm font-medium mb-3 pb-2 border-b"
            style={{ color: "var(--muted)", borderColor: "var(--border)" }}
          >
            {t("architecture")}
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--ink)" }}>
            {architecture}
          </p>
        </div>
      )}
      {highlights.length > 0 && (
        <div>
          <h2
            className="text-sm font-medium mb-3 pb-2 border-b"
            style={{ color: "var(--muted)", borderColor: "var(--border)" }}
          >
            {t("implementation")}
          </h2>
          <ul className="space-y-2">
            {highlights.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                <span aria-hidden="true" style={{ color: "var(--accent)" }}>–</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
