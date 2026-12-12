import type { Metadata } from "next";
import Link from "next/link";
import WorkProjectGrid from "./WorkProjectGrid";
import { workProjects } from "./projects";

export const metadata: Metadata = {
  title: "Our Work | Grafity",
  description:
    "Explore selected brands and digital products brought to life with Grafity.",
};

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-dark pt-[75px] text-white">
      <section className="container px-6 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24">
        <nav
          aria-label="Breadcrumb"
          className="text-xs font-medium uppercase tracking-[0.2em]"
        >
          <ol className="flex items-center gap-2">
            <li>
              <Link
                className="text-white/55 transition-colors hover:text-primary"
                href="/"
              >
                Grafity
              </Link>
            </li>
            <li aria-hidden="true" className="text-white/35">
              /
            </li>
            <li aria-current="page" className="text-primary">
              Work
            </li>
          </ol>
        </nav>
        <h1 className="mt-5 max-w-5xl font-heading text-5xl font-normal leading-[1.05] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
          Work made to move things forward.
        </h1>
        <p className="mt-8 max-w-6xl font-heading text-2xl leading-[1.35] tracking-[-0.035em] text-white/70 sm:text-3xl lg:mt-12 lg:text-4xl">
          From product stories and digital platforms to services that help
          people make their next move, each project starts with a clear purpose.
        </p>
      </section>

      <section
        aria-label="Grafity client projects"
        className="container px-6 pb-24 md:px-10 md:pb-32"
      >
        <WorkProjectGrid projects={workProjects} />
      </section>
    </main>
  );
}
