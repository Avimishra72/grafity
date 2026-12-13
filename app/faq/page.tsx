import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ | Grafity",
  description:
    "Answers to common questions about Grafity's branding, design, development, and digital services.",
};

const questions = [
  {
    question: "What does Grafity do?",
    answer:
      "Grafity brings branding, UX/UI design, development, CMS, and mobile app services together to create digital experiences for businesses.",
  },
  {
    question: "Can you help with an existing website or product?",
    answer:
      "Yes. Share what you have and what you want to improve. We can discuss the right design or development support for your needs.",
  },
  {
    question: "How do I get started?",
    answer:
      "Tell us a little about your business, your goals, and what you need help with. Email hello@grafity.in and we can take it from there.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Timelines depend on the scope, deliverables, and feedback schedule. Once we understand your project, we can discuss a suitable timeline.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "Every project is different. Get in touch with an outline of what you need, and we can discuss the scope and an estimate.",
  },
];

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-dark pt-[75px] text-white">
      <section className="container px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
        <nav
          aria-label="Breadcrumb"
          className="text-xs font-medium uppercase tracking-[0.2em]"
        >
          <ol className="flex items-center gap-2">
            <li>
              <Link
                className="text-white/55 transition-colors hover:text-primary motion-reduce:transition-none"
                href="/"
              >
                Grafity
              </Link>
            </li>
            <li aria-hidden="true" className="text-white/35">
              /
            </li>
            <li aria-current="page" className="text-primary">
              FAQ
            </li>
          </ol>
        </nav>

        <h1 className="mt-5 max-w-5xl font-heading text-5xl font-normal leading-[1.05] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
          A few things you might be wondering.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">
          Here are some answers about working with Grafity. Have another
          question?{" "}
          <a
            className="text-primary transition-opacity hover:opacity-75 motion-reduce:transition-none"
            href="mailto:hello@grafity.in"
          >
            Get in touch
          </a>
          .
        </p>

        <div className="mt-12 max-w-4xl border-t border-white/10 md:mt-16">
          {questions.map((item) => (
            <details className="group border-b border-white/10" key={item.question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-heading text-xl text-white marker:hidden [&::-webkit-details-marker]:hidden sm:py-7 sm:text-2xl">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-2xl text-primary transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                >
                  +
                </span>
              </summary>
              <p className="max-w-3xl pb-6 pr-10 text-sm leading-6 text-white/60 sm:pb-7 sm:text-base sm:leading-7">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
