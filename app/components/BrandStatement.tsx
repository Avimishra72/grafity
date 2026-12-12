"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const STATEMENT =
  "We combine creativity, technology and passion to bring you the best results in web design. Our fresh approach is focused on creating and building a deep love for your brand.";
const WORDS = STATEMENT.split(" ");

export default function BrandStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLImageElement>(null);
  const [activeWord, setActiveWord] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let frame = 0;
    const updateActiveWord = () => {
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
        const nextWord = Math.min(
          WORDS.length - 1,
          Math.floor(progress * WORDS.length),
        );
        setActiveWord((currentWord) =>
          currentWord === nextWord ? currentWord : nextWord,
        );
      });
    };

    window.addEventListener("scroll", updateActiveWord, { passive: true });
    window.addEventListener("resize", updateActiveWord);
    updateActiveWord();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveWord);
      window.removeEventListener("resize", updateActiveWord);
    };
  }, []);

  useEffect(() => {
    const mark = markRef.current;
    if (!mark || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    const updateMark = (rotateX: number, rotateY: number) => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        mark.style.transform = `translate(-50%, -50%) perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
    };
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      updateMark(Math.max(-8, Math.min(8, -y * 8)), Math.max(-8, Math.min(8, x * 8)));
    };
    const resetMark = () => updateMark(0, 0);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", resetMark);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", resetMark);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-label="About Grafity"
      className="relative min-h-[320svh] scroll-mt-[75px] overflow-clip"
    >
      <div className="sticky top-[75px] flex min-h-[calc(100svh-75px)] items-center">
        <div className="container relative flex min-h-[calc(100svh-75px)] items-center justify-center px-6 py-20 md:px-10">
          <Image
            ref={markRef}
            src="/assets/img/favicon.png"
            alt=""
            aria-hidden="true"
            width={520}
            height={520}
            sizes="(max-width: 768px) 60vw, 520px"
            style={{
              transform:
                "translate(-50%, -50%) perspective(900px) rotateX(0deg) rotateY(0deg)",
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[min(60vw,520px)] w-[min(60vw,520px)] opacity-[0.045] transition-transform duration-300 ease-out will-change-transform"
          />

          <p className="relative z-10 max-w-4xl text-center font-heading text-[clamp(1.4rem,3vw,2.75rem)] font-normal leading-[1.65] tracking-[-0.035em] text-white/25">
            {WORDS.map((word, index) => (
              <span
                className={`transition-colors duration-500 ease-out motion-reduce:transition-none ${
                  index < activeWord
                    ? "text-white"
                    : index === activeWord
                      ? "text-primary"
                      : "text-white/25"
                }`}
                key={`${word}-${index}`}
              >
                {word}
                {index < WORDS.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
