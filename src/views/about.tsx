"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { useT } from "@/i18n/client";
import { msg } from "@/i18n/translate";
import ContactCta from "@/components/ContactCta";
import Reveal from "@/components/Reveal";
import { s3Media } from "@/lib/media";
import { site } from "@/lib/site";

function SectionLabel({
  children,
  dark = false,
}: {
  children: string;
  dark?: boolean;
}) {
  return (
    <span
      className={`block text-[0.68rem] font-bold tracking-[0.22em] uppercase ${
        dark ? "text-accent" : "text-primary"
      }`}
    >
      {children}
    </span>
  );
}

const ondaLink = (c: ReactNode) => (
  <a
    href={site.ondaUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary"
  >
    {c}
  </a>
);

/**
 * `crop` is the 4:5 area of the original photo to show, as fractions of its
 * width and height. It keeps the person large and other companies' trial signs
 * out of the frame.
 */
const team = [
  {
    name: "Joao Cavalcanti",
    initials: "JC",
    role: msg("Co-founder, Engineering"),
    bio: msg("Joao builds the software behind SeedSense. A Computer Science graduate of Cal Poly, Joao brings experience in product software development at Udemy, a large tech company."),
    photo: {
      src: s3Media("joao_in_the_field.jpeg"),
      width: 768,
      height: 1024,
      crop: { x: 154 / 768, y: 330 / 1024, width: 448 / 768, height: 560 / 1024 },
    },
  },
  {
    name: "Hunter Singh",
    initials: "HS",
    role: msg("Co-founder, Product"),
    bio: msg("Hunter shapes the product, drawing on an extensive background in agriculture. An Ag Business graduate of Cal Poly, he gained seed trialing experience at Santa Maria Seeds and now runs a seed testing lab."),
    photo: {
      src: s3Media("hunter_in_the_field.jpeg"),
      width: 5120,
      height: 3840,
      crop: { x: 1700 / 5120, y: 1250 / 3840, width: 2000 / 5120, height: 2500 / 3840 },
    },
  },
  {
    name: "Faseeh Hyder",
    initials: "FH",
    role: msg("Engineering"),
    bio: msg("Faseeh has been the main engineer on SeedSense since the project began in 2024. He works across the mobile app, the web app and the backend, including the offline sync that lets teams score trials without signal. He holds a degree in Computer Systems Engineering from Mehran University."),
    photo: null,
  },
];

export default function AboutPage() {
  const t = useT();
  return (
    <>
      <section className="relative overflow-hidden bg-cream px-6 pt-24 pb-16 text-center sm:px-8 sm:pt-28 sm:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute top-[40%] left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse,rgba(40,89,59,0.06)_0%,transparent_65%)]"
        />
        <div className="relative z-10 mx-auto max-w-[720px]">
          <div className="mb-8 inline-flex items-center gap-3.5 text-[0.68rem] font-semibold tracking-[0.24em] text-primary uppercase before:inline-block before:h-px before:w-8 before:bg-primary/40 before:content-[''] after:inline-block after:h-px after:w-8 after:bg-primary/40 after:content-['']">
            Onda Software
          </div>
          <h1 className="heading-display mb-6 text-ink">{t("Who We Are")}</h1>
          <p className="mx-auto max-w-[540px] text-[clamp(1.05rem,2vw,1.2rem)] leading-[1.75] font-light text-fern">
            {t.rich(
              "SeedSense is part of <onda>Onda Software</onda>, built by people who have planted the trials and written the software.",
              { onda: ondaLink },
            )}
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-night px-6 py-16 text-center sm:px-8 sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(102,187,106,0.06)_0%,transparent_70%)]"
        />
        <Reveal className="relative z-10 mx-auto max-w-[820px]">
          <SectionLabel dark>{t("Our Mission")}</SectionLabel>
          <h2 className="heading-section mt-6 text-white">
            {t("Simplifying seed trialing for smarter business decisions.")}
          </h2>
        </Reveal>
      </section>

      <section className="bg-white px-6 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[1100px]">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-20">
            <div>
              <Reveal>
                <SectionLabel>{t("The Founders")}</SectionLabel>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="heading-section mt-3 text-forest">
                  {t("Seed industry know-how. Software craft.")}
                </h2>
              </Reveal>
            </div>
            <Reveal delay={2} className="space-y-5">
              <p className="text-[1.05rem] leading-[1.82] text-[#5e6e60]">
                {t(
                  "Joao Cavalcanti and Hunter Singh are Cal Poly graduates who took different paths, one into software and the other into seeds. After years in their own industries, they started the company to help Seedway with its trials.",
                )}
              </p>
              <p className="text-[1.05rem] leading-[1.82] text-[#5e6e60]">
                {t(
                  "Seed companies kept describing the same frustration: trial data scattered across spreadsheets, emails, and notebooks, with no single source of truth to show which variety to sell next. SeedSense is built by people who know both the code and the field.",
                )}
              </p>
              <p className="text-[1.05rem] leading-[1.82] text-[#5e6e60]">
                {t.rich(
                  "SeedSense is part of <onda>Onda Software</onda>, a company focused on solving niche problems with practical tools — not generic software that asks the industry to change how it works.",
                  { onda: ondaLink },
                )}
              </p>
            </Reveal>
          </div>

          <ul className="mt-14 grid grid-cols-1 gap-10 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {team.map((person, index) => (
              <li key={person.name}>
                <Reveal delay={index as 0 | 1 | 2}>
                  {person.photo ? (
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-mint">
                      <Image
                        src={person.photo.src}
                        alt={person.name}
                        width={person.photo.width}
                        height={person.photo.height}
                        className="absolute max-w-none"
                        style={{
                          width: `${100 / person.photo.crop.width}%`,
                          height: `${100 / person.photo.crop.height}%`,
                          left: `${(-100 * person.photo.crop.x) / person.photo.crop.width}%`,
                          top: `${(-100 * person.photo.crop.y) / person.photo.crop.height}%`,
                        }}
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden
                      className="flex aspect-[4/5] w-full items-center justify-center rounded-[22px] bg-mint font-serif text-[4rem] font-light text-primary/50"
                    >
                      {person.initials}
                    </div>
                  )}
                  <h3 className="heading-card mt-6 text-ink">{person.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-primary">
                    {t(person.role)}
                  </p>
                  <p className="mt-3 text-[0.98rem] leading-[1.7] text-[#5e6e60]">
                    {t(person.bio)}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
