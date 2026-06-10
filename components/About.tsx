"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button, Container, Eyebrow, Reveal } from "./ui";
import { stagger, fadeUp, scaleIn, viewportOnce } from "@/lib/motion";

const points = [
  "Board-certified specialists trained across the US, UK & Europe",
  "Same-day crowns with in-house CEREC technology",
  "Sedation options for completely anxiety-free visits",
  "Transparent, all-inclusive pricing — no hidden fees",
];

export default function About() {
  return (
    <section id="about" className="section-py bg-white">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        {/* image */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative order-last lg:order-first"
        >
          <div className="relative aspect-square overflow-hidden rounded-[2rem] shadow-lift">
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80"
              alt="Modern dental studio interior"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-6 -right-2 rounded-2xl border border-sand-200 bg-sand px-6 py-5 shadow-lift sm:-right-6">
            <p className="font-display text-3xl font-semibold text-gold">98%</p>
            <p className="text-sm text-ink-600">patient retention rate</p>
          </div>
        </motion.div>

        {/* copy */}
        <div>
          <Reveal>
            <Eyebrow>Why Lumière</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink text-balance md:text-5xl">
              A practice built around your comfort & confidence.
            </h2>
            <p className="mt-5 text-lg text-ink-600">
              We pair meticulous clinical craft with a calm, hospitality-led
              experience. Every detail — from the consultation to the final
              reveal — is designed to feel effortless.
            </p>
          </Reveal>

          <motion.ul
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-8 space-y-4"
          >
            {points.map((p) => (
              <motion.li
                key={p}
                variants={fadeUp}
                className="flex items-start gap-3"
              >
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-ink-700">{p}</span>
              </motion.li>
            ))}
          </motion.ul>

          <Reveal delay={0.2} className="mt-9">
            <Button href="#booking" withArrow>
              Meet the team
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
