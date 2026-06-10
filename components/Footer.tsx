import Link from "next/link";
import { Instagram, Facebook, Twitter, MapPin, Mail } from "lucide-react";
import { Container } from "./ui";

const groups = [
  {
    title: "Treatments",
    links: ["Veneers", "Implants", "Whitening", "Aligners", "Smile Design"],
  },
  {
    title: "Practice",
    links: ["About Us", "Our Team", "Technology", "Reviews", "Careers"],
  },
  {
    title: "Visit",
    links: ["Book Online", "Locations", "New Patients", "Financing", "FAQ"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-sand-200 bg-white">
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          {/* brand */}
          <div>
            <Link href="#top" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-ink text-white font-display text-lg">
                L
              </span>
              <span className="font-display text-xl font-semibold tracking-tight text-ink">
                Lumière<span className="text-gold">.</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-600">
              A premium cosmetic & restorative dental studio crafting confident
              smiles, one patient at a time.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid h-10 w-10 place-items-center rounded-full border border-sand-200 text-ink-600 transition-colors hover:border-gold hover:bg-gold hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* link groups */}
          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-ink">
                {g.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {g.links.map((l) => (
                  <li key={l}>
                    <Link
                      href="#"
                      className="text-sm text-ink-600 transition-colors hover:text-gold"
                    >
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-sand-200 pt-8 text-sm text-ink-600 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" />
              123 Park Avenue, Suite 500
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4 text-gold" />
              hello@lumieredental.com
            </span>
          </div>
          <p>© {new Date().getFullYear()} Lumière Dental. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
