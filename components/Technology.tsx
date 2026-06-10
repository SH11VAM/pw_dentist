"use client";

import { motion } from "framer-motion";
import { Container, Eyebrow, Reveal } from "./ui";

const brands = [
  "Straumann",
  "Invisalign",
  "CEREC",
  "3M ESPE",
  "Nobel Biocare",
  "Itero",
  "Dentsply",
  "Zeiss",
];

export default function Technology() {
  // duplicate the list so the marquee loops seamlessly
  const loop = [...brands, ...brands];

  return (
    <section id="technology" className="section-py">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>
            <span className="mx-auto">Technology</span>
          </Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink text-balance md:text-5xl">
            Powered by the world&apos;s finest dental technology.
          </h2>
          <p className="mt-5 text-lg text-ink-600">
            We invest in best-in-class systems so your treatment is faster,
            gentler and more predictable than ever.
          </p>
        </Reveal>
      </Container>

      {/* edge-to-edge marquee */}
      <div className="relative mt-14 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-sand to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-sand to-transparent" />
        <motion.div
          className="flex w-max gap-16 py-2"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, ease: "linear", repeat: Infinity }}
        >
          {loop.map((b, i) => (
            <span
              key={`${b}-${i}`}
              className="whitespace-nowrap font-display text-2xl font-medium tracking-tight text-ink-600/60 transition-colors hover:text-ink md:text-3xl"
            >
              {b}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
