import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/grafity_ig/",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/917738663225",
  },
];

const footerLinks = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/work" },
  { label: "FAQ", href: "/faq" },
];

export default function SiteFooter() {
  return (
    <footer className="overflow-hidden border-t border-white/10 bg-dark">
      <div className="container px-6 pt-12 md:px-10 md:pt-16">
        <div className="flex flex-col justify-between gap-10 sm:flex-row">
          <nav aria-label="Social links">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
              Follow
            </p>
            <ul className="mt-4 flex gap-6">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    className="text-sm text-white/70 transition-colors hover:text-primary motion-reduce:transition-none sm:text-base"
                    href={link.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer navigation">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
              Explore
            </p>
            <ul className="mt-4 flex gap-6">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    className="text-sm text-white/70 transition-colors hover:text-primary motion-reduce:transition-none sm:text-base"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="mt-10 border-t border-white/10 py-5 text-xs text-white/40 sm:text-sm">
          © {new Date().getFullYear()} Grafity. All rights reserved.
        </p>

        <Link
          aria-label="Grafity home"
          className="footer-logo-link block w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          href="/#top"
        >
          <Image
            aria-hidden="true"
            alt=""
            className="footer-logo h-auto w-full"
            height={249}
            src="/assets/img/logo.svg"
            width={1097}
          />
        </Link>
      </div>
    </footer>
  );
}
