"use client";

import { motion } from "framer-motion";
import { Phone, CalendarCheck } from "lucide-react";
import { Button, Container } from "./ui";
import { viewportOnce } from "@/lib/motion";

export default function Booking() {
  return (
    <section id="booking" className="section-py">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2.5rem] bg-ink px-8 py-16 text-center text-white md:px-16 md:py-24"
        >
          {/* ambient gold glow */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-soft">
              <CalendarCheck className="h-4 w-4" />
              Free consultation
            </span>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-tight text-balance md:text-6xl">
              Your new smile starts here.
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-lg text-white/70">
              Book a complimentary consultation with one of our specialists.
              We&apos;ll assess, advise and design a plan made entirely for you.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button
                href="#"
                withArrow
                className="bg-gold-grad text-ink hover:opacity-95"
              >
                Book your free consultation
              </Button>
              <a
                href="tel:+10000000000"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-gold-soft" />
                +1 (000) 000-0000
              </a>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
