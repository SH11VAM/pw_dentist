"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, ShieldCheck, Sparkles } from "lucide-react";
import { Button, Container } from "./ui";
import { EASE, stagger, fadeUp } from "@/lib/motion";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
      {/* ambient background accents */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[30rem] w-[30rem] rounded-full bg-ink/5 blur-3xl" />
      </div>

      <Container className="grid items-center gap-14 pb-20 lg:grid-cols-2 lg:gap-10 lg:pb-28">
        {/* Left — copy */}
        <motion.div variants={stagger} initial="hidden" animate="visible">
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-sand-300 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink-600 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Award-winning cosmetic dentistry
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink text-balance sm:text-6xl lg:text-[4.5rem]"
          >
            Stunning smiles,
            <br />
            <span className="italic text-gold">crafted</span> with care.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-md text-lg leading-relaxed text-ink-600"
          >
            Precision implants, porcelain veneers and digital smile design —
            delivered by world-class specialists, backed by a lifetime warranty.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button href="#booking" withArrow>
              Book your consultation
            </Button>
            <Button href="#results" variant="outline">
              View transformations
            </Button>
          </motion.div>

          {/* mini social proof */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex items-center gap-5"
          >
            <div className="flex -space-x-3">
              {[
                "1438761681033-6461ffad8d80",
                "1494790108377-be9c29b29330",
                "1500648767791-00dcc994a43e",
                "1534528741775-53994a69daeb",
              ].map((id) => (
                <span
                  key={id}
                  className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-sand ring-1 ring-sand-300"
                >
                  <Image
                    src={`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=80&q=80`}
                    alt="Happy patient"
                    fill
                    className="object-cover"
                  />
                </span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-0.5 text-sm text-ink-600">
                <span className="font-semibold text-ink">4.9/5</span> from 2,400+
                reviews
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right — image stack */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
            <Image
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80"
              alt="Patient with a confident, healthy smile"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
          </div>

          {/* floating warranty card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.6 }}
            className="absolute -left-4 bottom-10 flex items-center gap-3 rounded-2xl border border-sand-200 bg-white/90 p-4 shadow-lift backdrop-blur sm:-left-8"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold/15 text-gold">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Lifetime Warranty</p>
              <p className="text-xs text-ink-600">On every restoration</p>
            </div>
          </motion.div>

          {/* floating stat chip */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.75 }}
            className="absolute -right-3 top-10 rounded-2xl border border-sand-200 bg-ink p-4 text-white shadow-lift sm:-right-6"
          >
            <p className="font-display text-2xl font-semibold">1M+</p>
            <p className="text-xs text-white/70">smiles transformed</p>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
