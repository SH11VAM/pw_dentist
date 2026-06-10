"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Container, Eyebrow, Reveal } from "./ui";
import { stagger, fadeUp, viewportOnce } from "@/lib/motion";

const reviews = [
  {
    quote:
      "I finally smile in photos again. The team made the whole veneer process feel calm, considered and genuinely luxurious.",
    name: "Amara Okafor",
    role: "Veneers · London",
    img: "1573496359142-b8d87734a5a2",
  },
  {
    quote:
      "Twenty years of dental anxiety, gone. Same-day implants, zero pain, and the result is indistinguishable from real teeth.",
    name: "James Whitfield",
    role: "Implants · New York",
    img: "1507003211169-0a1dd7228f2d",
  },
  {
    quote:
      "The 3D smile preview sold me instantly — I knew exactly what I was getting. The final result was even better.",
    name: "Sofia Marchetti",
    role: "Smile Design · Milan",
    img: "1544005313-94ddf0286df2",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-py bg-white">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <Eyebrow>Loved by patients</Eyebrow>
          </div>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink text-balance md:text-5xl">
            Stories worth smiling about.
          </h2>
        </Reveal>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {reviews.map((r) => (
            <motion.figure
              key={r.name}
              variants={fadeUp}
              className="flex flex-col rounded-3xl border border-sand-200 bg-sand p-8 transition-shadow duration-300 hover:shadow-soft"
            >
              <Quote className="h-8 w-8 text-gold" />
              <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-ink-700">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-sand-200 pt-5">
                <span className="relative h-11 w-11 overflow-hidden rounded-full">
                  <Image
                    src={`https://images.unsplash.com/photo-${r.img}?auto=format&fit=crop&w=100&q=80`}
                    alt={r.name}
                    fill
                    className="object-cover"
                  />
                </span>
                <span>
                  <span className="block font-semibold text-ink">{r.name}</span>
                  <span className="block text-sm text-ink-600">{r.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
