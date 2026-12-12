import BrandStatement from "./components/BrandStatement";
import AnimatedArrow from "./components/AnimatedArrow";
import ParticleField from "./components/ParticleField";
import ServicesSection from "./components/ServicesSection";
import WorkShowcase from "./components/WorkShowcase";

export default function Home() {
  return (
    <main className="relative isolate min-h-screen bg-dark pt-[75px] text-white" id="top">
      <section
        aria-labelledby="hero-title"
        className="relative isolate min-h-[calc(100svh-75px)] overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <ParticleField />
        </div>

        <div className="container relative z-10 grid min-h-[calc(100svh-75px)] items-center gap-4 px-6 py-10 md:grid-cols-2 md:gap-8 md:px-10 md:py-12">
          <div className="intro-content">
            <h1
              id="hero-title"
              className="font-heading text-[clamp(2rem,7.3vw,80px)] font-normal leading-[1.2] tracking-[-0.065em]"
            >
              <span className="block">We help you to build </span>
              <span className="block">your business face on</span>
              <span className="block whitespace-nowrap text-transparent [-webkit-text-stroke:1px_var(--brand-primary)]">
                The Web World.
              </span>
            </h1>
            <a
              className="group mt-8 inline-flex min-h-11 items-center gap-3 rounded-full bg-primary px-6 text-xs font-semibold tracking-wide text-dark"
              href="mailto:hello@grafity.in"
            >
              LET&apos;S TALK
              <AnimatedArrow />
            </a>
          </div>

          <div
            aria-hidden="true"
            className="min-h-[min(72vw,520px)] md:min-h-[min(66vh,640px)]"
          />
        </div>
      </section>

      <BrandStatement />
      <ServicesSection />
      <WorkShowcase />
    </main>
  );
}
