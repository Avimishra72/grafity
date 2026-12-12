import Image from "next/image";
import Link from "next/link";
import AnimatedArrow from "./AnimatedArrow";

export default function SiteHeader() {
  return (
    <header className="intro-header fixed inset-x-0 top-0 z-30 h-[75px] border-b border-white/10 bg-dark/95 backdrop-blur">
      <div className="container flex h-full items-center justify-between px-6 md:px-10">
        <Link
          className="inline-flex shrink-0 items-center"
          href="/#top"
          aria-label="Grafity home"
        >
          <Image
            src="/assets/img/logo.svg"
            alt="Grafity"
            width={180}
            height={42}
            priority
            className="h-auto w-[116px] sm:w-[148px] md:w-[180px]"
          />
        </Link>

        <nav
          className="flex items-center gap-4 text-base text-white/75 md:gap-10"
          aria-label="Main navigation"
        >
          <Link
            className="hidden transition-colors hover:text-primary md:inline-flex"
            href="/#about"
          >
            About Us
          </Link>
          <Link className="transition-colors hover:text-primary" href="/work">
            Work
          </Link>
          <Link
            className="hidden transition-colors hover:text-primary md:inline-flex"
            href="/#services"
          >
            Services
          </Link>
        </nav>

        <a
          className="group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-dark transition-opacity hover:opacity-80 sm:px-6 sm:text-base"
          href="mailto:hello@grafity.in"
        >
          Connect with us
          <AnimatedArrow />
        </a>
      </div>
    </header>
  );
}
