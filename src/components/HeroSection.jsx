"use client";

import Image from "next/image";
import { useParallax } from "@/lib/useParallax";

export default function HeroSection() {
  const parallaxRef = useParallax({ distance: 160, over: 500 });

  return (
    <section className="relative min-h-dvh w-full overflow-hidden">
      <div
        ref={parallaxRef}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/me.webp"
          alt="Alston Dsouza standing on a forest canopy walkway"
          fill
          priority
          sizes="100vw"
          // Sits behind a 45% black overlay, so compression artifacts are
          // invisible and the default quality of 75 is wasted bytes.
          quality={60}
          className="object-cover"
        />
      </div>

      <div className="absolute inset-0 z-10 bg-black/45" />

      <div className="relative z-20 flex min-h-dvh flex-col items-center justify-center px-6 text-center text-white">
        <h1 className="animate-rise text-4xl font-bold sm:text-5xl md:text-6xl">
          Hello, I am Alston!
        </h1>

        <p
          className="animate-rise mt-4 max-w-2xl text-base sm:text-lg md:text-xl"
          style={{ animationDelay: "120ms" }}
        >
          Software Developer, Digital Communicator, and Recent Graduate
        </p>

        <div
          className="animate-rise mt-8 flex flex-wrap justify-center gap-4"
          style={{ animationDelay: "240ms" }}
        >
          <a
            href="#projects"
            className="rounded-full bg-white px-6 py-3 font-bold text-black transition hover:-translate-y-0.5 hover:bg-gray-300"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-full border border-white px-6 py-3 font-bold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-black"
          >
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
