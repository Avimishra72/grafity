import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AnimatedArrow from "../../components/AnimatedArrow";
import { workProjects } from "../projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return workProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = workProjects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found | Grafity" };
  }

  return {
    title: `${project.name} | Work | Grafity`,
    description: project.overview,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = workProjects.findIndex((item) => item.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = workProjects[projectIndex];
  const nextProject = workProjects[(projectIndex + 1) % workProjects.length];

  return (
    <main className="min-h-screen bg-dark pt-[75px] text-white">
      <article className="container px-6 pb-20 pt-10 md:px-10 md:pt-14">
        <Link
          className="inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-primary"
          href="/work"
        >
          <span aria-hidden="true">←</span>
          All work
        </Link>

        <div className="mt-10 grid gap-8 md:mt-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              {project.industry}
            </p>
            <h1 className="mt-4 font-heading text-5xl font-normal tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              {project.name}
            </h1>
            <p className="mt-5 max-w-2xl font-heading text-2xl leading-snug text-white/80 sm:text-3xl">
              {project.headline}
            </p>
          </div>

          <div>
            <p className="max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
              {project.overview}
            </p>
            <a
              className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary transition-opacity hover:opacity-75 sm:text-base"
              href={project.website}
              rel="noreferrer"
              target="_blank"
            >
              Visit live website
              <AnimatedArrow />
            </a>
          </div>
        </div>

        <figure className="relative mt-12 aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#252725] md:mt-16">
          <Image
            alt={project.previewAlt}
            className="object-cover object-top"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1200px"
            src={project.desktopPreview}
          />
        </figure>

        <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 md:mt-16 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
          <div>
            <h2 className="font-heading text-xl font-normal">Project focus</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.focus.map((item) => (
                <li
                  className="rounded-full border border-white/15 px-3 py-2 text-sm text-white/65"
                  key={item}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
            <section>
              <h2 className="font-heading text-xl font-normal">The brief</h2>
              <p className="mt-3 text-sm leading-6 text-white/60 sm:text-base sm:leading-7">
                {project.brief}
              </p>
            </section>
            <section>
              <h2 className="font-heading text-xl font-normal">Our approach</h2>
              <p className="mt-3 text-sm leading-6 text-white/60 sm:text-base sm:leading-7">
                {project.approach}
              </p>
            </section>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
              Next project
            </p>
            <Link
              className="group mt-2 inline-flex items-center gap-3 font-heading text-3xl transition-colors hover:text-primary sm:text-4xl"
              href={`/work/${nextProject.slug}`}
            >
              {nextProject.name}
              <AnimatedArrow className="h-5 w-5 text-primary" />
            </Link>
          </div>
          <Link
            className="group inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-primary sm:text-base"
            href="/work"
          >
            View all work
            <AnimatedArrow />
          </Link>
        </div>
      </article>
    </main>
  );
}
