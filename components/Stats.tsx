"use client";

import { motion } from "framer-motion";
import { Container } from "./ui";
import { stagger, fadeUp, viewportOnce } from "@/lib/motion";

const stats = [
  { value: "1M+", label: "Smiles transformed" },
  { value: "100K+", label: "Happy patients" },
  { value: "25+", label: "Countries served" },
  { value: "20yrs", label: "Of excellence" },
];

export default function Stats() {
  return (
    <section className="border-y border-sand-200 bg-white">
      <Container>
        <motion.dl
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-4 md:py-16"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              className="text-center md:text-left"
            >
              <dt className="font-display text-4xl font-semibold text-ink md:text-5xl">
                {s.value}
              </dt>
              <dd className="mt-2 text-sm font-medium uppercase tracking-wider text-ink-600">
                {s.label}
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
