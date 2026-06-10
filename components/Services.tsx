"use client";

import { motion } from "framer-motion";
import {
  Gem,
  Sparkles,
  Smile,
  Stethoscope,
  Activity,
  ScanFace,
  ArrowUpRight,
} from "lucide-react";
import { Container, Eyebrow, Reveal } from "./ui";
import { stagger, fadeUp, viewportOnce } from "@/lib/motion";

const services = [
  {
    icon: Gem,
    title: "Porcelain Veneers",
    desc: "Hand-crafted, ultra-thin veneers for a flawless, natural-looking smile.",
  },
  {
    icon: Smile,
    title: "Dental Implants",
    desc: "Permanent, titanium-anchored teeth that look, feel and function like your own.",
  },
  {
    icon: Sparkles,
    title: "Teeth Whitening",
    desc: "Clinically-proven brightening that lifts years of staining in a single visit.",
  },
  {
    icon: ScanFace,
    title: "Digital Smile Design",
    desc: "Preview your new smile in 3D before treatment ever begins.",
  },
  {
    icon: Activity,
    title: "Invisible Aligners",
    desc: "Discreetly straighten teeth with custom clear aligners, monitored remotely.",
  },
  {
    icon: Stethoscope,
    title: "General & Preventive",
    desc: "Gentle check-ups, hygiene and restorative care for the whole family.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-py">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>What we do</Eyebrow>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink text-balance md:text-5xl">
            Comprehensive care, delivered with artistry.
          </h2>
          <p className="mt-5 text-lg text-ink-600">
            From a routine clean to a complete smile makeover — every treatment
            is tailored, precise and remarkably comfortable.
          </p>
        </Reveal>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                variants={fadeUp}
                className="group relative overflow-hidden rounded-3xl border border-sand-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lift"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-sand-100 text-ink transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-ink">
                  {s.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-600">{s.desc}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Learn more
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </motion.article>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
