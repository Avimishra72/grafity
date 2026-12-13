"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    name: "Branding",
    chips: ["Strategy", "Identity", "Systems"],
    description:
      "At Grafity, we uncover what makes your brand distinct. We shape it into a clear, memorable identity. Every touchpoint stays consistent as you grow.",
    icon: (
      <Image
        alt=""
        className="service-icon-branding h-full w-full object-contain"
        height={212}
        src="/assets/img/branding-mark.png"
        width={238}
      />
    ),
  },
  {
    name: "UX/UI",
    chips: ["Research", "UX", "UI"],
    description:
      "We turn customer needs into clear, considered journeys. Grafity designs each screen to feel natural and purposeful. Using your product should feel effortless.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="3.75" y="4.75" width="24.5" height="22.5" rx="2.25" stroke="currentColor" strokeWidth="1.5" />
        <path className="service-icon-ui-content" d="M4 11h24M11 11v16M16 16h8M16 21h5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "Development",
    chips: ["Frontend", "Backend", "Integrations"],
    description:
      "From modern front ends to robust back ends, we choose the right stack for the job. Grafity builds fast, accessible websites, apps, and integrations. Flexible foundations, built to scale.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path className="service-icon-code" d="m11 9-7 7 7 7M21 9l7 7-7 7M18 5l-4 22" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "CMS",
    chips: ["Content models", "Workflows", "Publishing"],
    description:
      "We shape the CMS around your team's workflow. Add, view, edit, or remove content, and upload assets with ease. Publish updates without waiting on a developer.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="6" y="4" width="20" height="24" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path className="service-icon-cms-content" d="M11 10h10M11 15h10M11 20h6" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "Mobile apps",
    chips: ["iOS", "Android", "Cross-platform"],
    description:
      "We turn mobile ideas into useful everyday tools. Grafity designs and builds for iOS and Android. Simple to use, dependable, and made to scale.",
    icon: (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="8" y="3.75" width="16" height="24.5" rx="2.75" stroke="currentColor" strokeWidth="1.5" />
        <path className="service-icon-mobile-content" d="M13 7h6M14.5 24h3" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;
    const updateActiveService = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const headerHeight =
          document.querySelector("header")?.getBoundingClientRect().height ?? 0;
        const stickyHeight = window.innerHeight - headerHeight;
        const scrollDistance = section.offsetHeight - stickyHeight;
        const progress =
          scrollDistance > 0
            ? Math.min(
                Math.max(
                  (headerHeight - section.getBoundingClientRect().top) /
                    scrollDistance,
                  0,
                ),
                1,
              )
            : 1;
        const nextService = Math.min(
          services.length - 1,
          Math.floor(progress * services.length),
        );
        setActiveService((currentService) =>
          currentService === nextService ? currentService : nextService,
        );
      });
    };

    window.addEventListener("scroll", updateActiveService, { passive: true });
    window.addEventListener("resize", updateActiveService);
    updateActiveService();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveService);
      window.removeEventListener("resize", updateActiveService);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-title"
      className="relative z-10 min-h-[280svh] scroll-mt-[75px] border-t border-white/10 bg-dark"
    >
      <div className="sticky top-[75px] flex min-h-[calc(100svh-75px)] items-center">
        <div className="container grid min-h-[calc(100svh-75px)] items-center gap-8 px-6 py-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:px-10">
          <div>
            <h2
              id="services-title"
              className="font-heading text-5xl font-normal tracking-[-0.06em] md:text-6xl lg:text-7xl"
            >
              What We Offer
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/55 sm:text-base sm:leading-7">
              Grafity brings strategy, design, and technology together to
              create digital experiences people remember.
            </p>
            <div className="mt-8 md:mt-12">
              <p className="flex items-baseline gap-2 font-heading">
                <span className="text-4xl text-primary">
                  {String(activeService + 1).padStart(2, "0")}
                </span>
                <span className="text-sm text-white/40">
                  / {String(services.length).padStart(2, "0")}
                </span>
              </p>
              <div
                aria-label="Service progress"
                aria-valuemin={1}
                aria-valuemax={services.length}
                aria-valuenow={activeService + 1}
                className="mt-3 h-px w-28 bg-white/15 md:w-40"
                role="progressbar"
              >
                <div
                  className="h-full bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none"
                  style={{
                    width: `${((activeService + 1) / services.length) * 100}%`,
                  }}
                />
              </div>
            </div>
          </div>

          <div className="relative min-h-[420px] sm:min-h-[460px] lg:min-h-[500px]">
            {services.map((service, index) => {
              const distance = index - activeService;
              const cardPosition =
                distance === 0
                  ? "z-30 translate-y-0 scale-100 opacity-100 border-primary/30"
                  : distance === 1
                    ? "z-20 translate-y-5 scale-[0.97] opacity-70 border-white/15"
                    : distance === 2
                      ? "z-10 translate-y-10 scale-[0.94] opacity-40 border-white/10"
                      : distance > 2
                        ? "z-0 translate-y-14 scale-[0.91] opacity-0 border-white/10"
                        : "z-0 -translate-y-12 scale-[0.95] opacity-0 border-white/10";
              const iconPosition =
                distance === 0
                  ? "service-icon-float opacity-100"
                  : "translate-y-1 -rotate-3 scale-[0.94] opacity-65";

              return (
                <article
                  aria-current={distance === 0 ? "step" : undefined}
                  className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border bg-[#202321] p-6 shadow-[0_24px_70px_-35px_rgba(0,0,0,0.8)] transition-all duration-700 ease-out motion-reduce:transition-none sm:p-8 lg:p-10 ${cardPosition}`}
                  key={service.name}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(202,252,1,0.08),transparent_70%)]"
                  />
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <h3 className="min-w-0 font-heading text-2xl font-normal tracking-[-0.05em] text-white sm:text-4xl lg:text-5xl">
                      {service.name}
                    </h3>
                    <span
                      aria-hidden="true"
                      className={`flex h-20 w-20 shrink-0 items-center justify-center text-primary/75 transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none min-[375px]:h-24 min-[375px]:w-24 sm:h-28 sm:w-28 lg:h-32 lg:w-32 ${iconPosition}`}
                    >
                      <span className="h-full w-full">{service.icon}</span>
                    </span>
                  </div>

                  <div className="relative z-10">
                    <div className="flex flex-wrap gap-2">
                      {service.chips.map((chip) => (
                        <span
                          className="rounded-full border border-white/10 px-3 py-1 text-base font-medium tracking-wide text-white/60"
                          key={chip}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 max-w-sm text-lg leading-7 text-white/65 sm:mt-6">
                      {service.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
