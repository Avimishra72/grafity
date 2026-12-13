import Image from "next/image";
import Link from "next/link";
import AnimatedArrow from "./AnimatedArrow";
import { workProjects } from "../work/projects";

export default function WorkShowcase() {
  return (
    <section
      aria-labelledby="home-work-title"
      className="relative z-10 overflow-hidden border-t border-white/10 bg-dark py-20 sm:py-28"
    >
      <div className="container flex items-end justify-between gap-6 px-6 md:px-10">
        <div>
          <h2
            id="home-work-title"
            className="font-heading text-5xl font-normal tracking-[-0.06em] sm:text-6xl"
          >
            Our Work
          </h2>
        </div>
        <Link
          className="group mb-1 inline-flex shrink-0 items-center gap-2 text-sm text-white/70 transition-colors hover:text-primary sm:text-base"
          href="/work"
        >
          View all work
          <AnimatedArrow />
        </Link>
      </div>

      <div
        aria-label="Featured client projects"
        className="mt-10 overflow-hidden sm:mt-14"
      >
        <div className="work-marquee flex w-max">
          {[false, true].map((isDuplicate) => (
            <div
              aria-hidden={isDuplicate}
              className="flex shrink-0 gap-4 pr-4 sm:gap-6 sm:pr-6"
              key={String(isDuplicate)}
            >
              {workProjects.map((project) => (
                <Link
                  aria-label={`${project.name} case study`}
                  className="group relative block w-[80vw] shrink-0 sm:w-[42vw] lg:w-[360px]"
                  href={`/work/${project.slug}`}
                  key={project.slug}
                  tabIndex={isDuplicate ? -1 : undefined}
                >
                  <div className="relative aspect-[1.32] overflow-hidden rounded-xl border border-white/10 bg-[#252725]">
                    <Image
                      alt=""
                      className="object-cover transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.02] group-hover:blur-[3px] group-focus-visible:blur-[3px]"
                      fill
                      sizes="(max-width: 640px) 80vw, (max-width: 1024px) 42vw, 360px"
                      src={project.desktopPreview}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                    <span className="absolute bottom-5 left-5 font-heading text-xl text-white sm:text-2xl">
                      {project.name}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-white/50">
                    {project.industry}
                  </p>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
