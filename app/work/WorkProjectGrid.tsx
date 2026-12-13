"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import AnimatedArrow from "../components/AnimatedArrow";
import type { WorkProject } from "./projects";

type WorkProjectGridProps = {
  projects: WorkProject[];
};

export default function WorkProjectGrid({ projects }: WorkProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categories = Array.from(new Set(projects.map(({ category }) => category)));
  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter(({ category }) => category === selectedCategory);

  return (
    <>
      <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-heading text-3xl font-normal tracking-[-0.05em] sm:text-4xl">
          Selected projects
        </h2>
        <label className="sr-only" htmlFor="work-category">
          Filter projects by category
        </label>
        <div className="relative w-full sm:w-64">
          <select
            className="min-h-12 w-full appearance-none rounded-md border border-white/15 bg-white/[0.04] px-4 pr-10 text-sm text-white outline-none transition-colors focus:border-primary"
            id="work-category"
            onChange={(event) => setSelectedCategory(event.target.value)}
            value={selectedCategory}
          >
            <option className="bg-dark" value="all">
              All categories
            </option>
            {categories.map((category) => (
              <option className="bg-dark" key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="m4 6 4 4 4-4"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>

      <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 md:gap-x-12 lg:gap-x-20">
        {filteredProjects.map((project, index) => (
          <Link
            className={`group block ${index % 2 === 1 ? "md:mt-20" : ""}`}
            href={`/work/${project.slug}`}
            key={project.slug}
          >
            <article className="relative aspect-[4/3] overflow-hidden rounded-md bg-[#252725]">
              <Image
                alt={project.previewAlt}
                className="object-cover object-top transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.02] group-hover:blur-[3px] group-focus-visible:blur-[3px]"
                fill
                priority={index < 2}
                sizes="(max-width: 768px) 100vw, 50vw"
                src={project.desktopPreview}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
              <div className="absolute inset-x-4 bottom-4 rounded-md border border-white/10 bg-black/65 p-5 backdrop-blur-xl transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-black/85 group-focus-visible:border-primary/40 group-focus-visible:bg-black/85 sm:inset-x-6 sm:bottom-6 sm:max-w-[78%] sm:p-6">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
                  {project.industry}
                </p>
                <h3 className="mt-2 font-heading text-2xl font-normal tracking-[-0.04em] sm:text-3xl">
                  {project.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/70 sm:text-base">
                  {project.headline}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-white transition-colors group-hover:text-primary sm:text-sm">
                  KNOW MORE
                  <AnimatedArrow />
                </span>
              </div>
            </article>
          </Link>
        ))}
      </div>
      {filteredProjects.length === 0 && (
        <p className="py-16 text-center text-white/60">
          No projects found in this category.
        </p>
      )}
    </>
  );
}
