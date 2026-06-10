"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { Container, Eyebrow, Reveal } from "./ui";
import { viewportOnce } from "@/lib/motion";

export default function Results() {
  const [pos, setPos] = useState(50);

  return (
    <section id="results" className="section-py bg-ink text-white">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Eyebrow>Real results</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-balance md:text-5xl">
            See the difference, slide for slide.
          </h2>
          <p className="mt-5 max-w-md text-lg text-white/70">
            Drag the handle to reveal genuine before-and-after transformations
            from our smile design studio. No filters, no retouching.
          </p>
          <dl className="mt-10 grid max-w-sm grid-cols-2 gap-8">
            <div>
              <dt className="font-display text-3xl font-semibold text-gold-soft">
                7 days
              </dt>
              <dd className="mt-1 text-sm text-white/60">Average treatment</dd>
            </div>
            <div>
              <dt className="font-display text-3xl font-semibold text-gold-soft">
                Painless
              </dt>
              <dd className="mt-1 text-sm text-white/60">Sedation available</dd>
            </div>
          </dl>
        </Reveal>

        {/* before/after comparison */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-[2rem] shadow-lift">
            {/* after (base layer) */}
            <Image
              src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80"
              alt="After treatment — bright, even smile"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink">
              After
            </span>

            {/* before (clipped from the right via clip-path) */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
            >
              <Image
                src="https://images.unsplash.com/photo-1612277795421-9bc7706a4a34?auto=format&fit=crop&w=900&q=80"
                alt="Before treatment"
                fill
                className="object-cover grayscale"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-white">
                Before
              </span>
            </div>

            {/* handle */}
            <div
              className="absolute inset-y-0 z-10 w-0.5 bg-white"
              style={{ left: `${pos}%` }}
            >
              <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-lift">
                <MoveHorizontal className="h-5 w-5" />
              </span>
            </div>
          </div>

          {/* range control */}
          <input
            type="range"
            min={0}
            max={100}
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Reveal before and after"
            className="mt-5 w-full cursor-pointer accent-gold"
          />
        </motion.div>
      </Container>
    </section>
  );
}
