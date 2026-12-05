import Image from "next/image";
import ParticleField from "./components/ParticleField";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark text-white" id="top">
      <header className="sticky top-0 z-20 h-[75px] border-b border-white/10 bg-dark/95 backdrop-blur">
        <div className="container flex h-full items-center justify-between px-6 md:px-10">
        <a className="inline-flex items-center" href="#top" aria-label="Grafity home">
          <Image
            src="/assets/img/logo.svg"
            alt="Grafity"
            width={180}
            height={42}
            priority
            className="h-auto w-[132px] md:w-[148px]"
          />
        </a>

        <nav className="hidden items-center gap-10 text-xs text-white/75 md:flex" aria-label="Main navigation">
          <a className="transition-colors hover:text-primary" href="#top">About Us</a>
          <a className="transition-colors hover:text-primary" href="#top">Services</a>
          <a className="transition-colors hover:text-primary" href="#top">Journey</a>
        </nav>

        <a className="inline-flex min-h-9 items-center rounded-full bg-primary px-5 text-xs font-medium text-dark transition-opacity hover:opacity-80" href="mailto:hello@grafity.in">
          Connect with us
        </a>
        </div>
      </header>

      <section
        aria-labelledby="hero-title"
        className="container relative isolate grid min-h-[calc(100svh-75px)] items-center gap-4 overflow-hidden px-6 py-10 md:grid-cols-2 md:gap-8 md:px-10 md:py-12"
      >
        <div className="pointer-events-none absolute inset-0 z-0">
          <ParticleField />
        </div>

        <div className="relative z-10">
          <h1 id="hero-title" className="font-heading text-[clamp(2.5rem,5vw,5.25rem)] font-normal leading-[1.03] tracking-[-0.065em]">
            <span className="block">We Help You To</span>
            <span className="block">Build Your</span>
            <span className="block text-transparent [-webkit-text-stroke:1px_var(--brand-primary)]">
              Business Face
            </span>
            <span className="block">On The Web World.</span>
          </h1>
          <a className="mt-8 inline-flex min-h-11 items-center gap-3 rounded-full bg-primary px-6 text-xs font-semibold tracking-wide text-dark transition-transform hover:translate-x-1" href="mailto:hello@grafity.in">
            LET&apos;S TALK
            <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 16 16" fill="none">
              <path d="M8 13V3m0 0L4 7m4-4 4 4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
            </svg>
          </a>
        </div>

        <div aria-hidden="true" className="min-h-[min(72vw,520px)] md:min-h-[min(66vh,640px)]" />
      </section>
    </main>
  );
}
