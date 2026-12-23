"use client";

import Image from "next/image";
import { FaChartBar, FaEnvelopeOpenText, FaSeedling } from "react-icons/fa";
import BrowserFrame from "@/components/BrowserFrame";
import ContactCta from "@/components/ContactCta";
import StakeholderSection, {
  PhoneFrame,
  PhotoFrame,
} from "@/components/benefits/StakeholderSection";
import Reveal from "@/components/Reveal";
import { useT } from "@/i18n/client";
import { msg } from "@/i18n/translate";
import { s3Media } from "@/lib/media";

const roles = [
  {
    href: "#product-developers",
    icon: FaSeedling,
    number: "01",
    title: msg("Product Developers"),
    text: msg(
      "Capture trials in the field, then share them across the company.",
    ),
  },
  {
    href: "#partners-growers",
    icon: FaEnvelopeOpenText,
    number: "02",
    title: msg("Partners & Growers"),
    text: msg("Receive trial maps and evaluation reports automatically."),
  },
  {
    href: "#sales-managers",
    icon: FaChartBar,
    number: "03",
    title: msg("Sales Managers"),
    text: msg("See which varieties work — and compare what to sell next."),
  },
] as const;

export default function BenefitsPage() {
  const t = useT();
  const br = () => <br />;
  return (
    <>
      <section className="relative flex min-h-[48vh] items-center justify-center overflow-hidden bg-cream px-6 pt-24 pb-16 text-center sm:min-h-[52vh] sm:px-8 sm:pt-32 sm:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute top-[35%] left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(ellipse,rgba(40,89,59,0.07)_0%,transparent_65%)]"
        />
        <div className="relative z-10 max-w-[760px]">
          <div className="mb-8 inline-flex items-center gap-3 text-[0.68rem] font-bold tracking-[0.24em] text-primary uppercase before:inline-block before:h-px before:w-7 before:bg-primary/40 before:content-[''] after:inline-block after:h-px after:w-7 after:bg-primary/40 after:content-['']">
            {t("Why SeedSense")}
          </div>
          <h1 className="heading-display mb-6 text-ink">
            {t.rich("Built for everyone<br/>who helps choose<br/>the next variety.", { br })}
          </h1>
          <p className="mx-auto max-w-[560px] text-[clamp(1rem,2vw,1.18rem)] leading-[1.75] font-light text-fern">
            {t(
              "Product developers capture the data. Partners, dealers, and growers receive the reports. Sales managers decide what to sell next.",
            )}
          </p>
        </div>
      </section>

      <nav
        aria-label={t("Who SeedSense is for")}
        className="border-b border-sage/35 bg-white px-6 py-12 sm:px-8"
      >
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-4 md:grid-cols-3">
          {roles.map((role, index) => (
            <Reveal key={role.href} delay={index as 0 | 1 | 2}>
              <a
                href={role.href}
                className="group flex h-full flex-col rounded-[18px] border border-sage/30 bg-cream/60 px-7 py-8 transition-all hover:-translate-y-1 hover:border-primary/25 hover:bg-cream hover:shadow-[0_18px_40px_rgba(40,89,59,0.1)]"
              >
                <span className="mb-4 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-primary">
                    <role.icon aria-hidden className="text-base" />
                  </span>
                  <span className="font-serif text-2xl font-light text-accent/50">
                    {role.number}
                  </span>
                </span>
                <h2 className="heading-card mb-2 text-ink">{t(role.title)}</h2>
                <p className="text-[0.95rem] leading-[1.65] text-fern">
                  {t(role.text)}
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </nav>

      <StakeholderSection
        id="product-developers"
        number="01"
        role={t("Product Developers")}
        title={t.rich(
          "Your field work decides<br/>what gets sold.",
          { br },
        )}
        text={t(
          "Log trials on a phone or tablet, online or fully offline. When the device reconnects, your results sync to the cloud and count toward each variety's record.",
        )}
        benefits={[
          {
            title: t("Record it where you see it"),
            text: t(
              "Capture locations, layouts, scores, photos, and notes in the app, even with no signal.",
            ),
          },
          {
            title: t("One set of results for the whole company"),
            text: t(
              "The moment you reconnect, trial data lands in the cloud, so research, sales, and leadership judge varieties on the same results.",
            ),
          },
          {
            title: t("No gaps in the trial"),
            text: t(
              "Assign thinning, monitoring, and evaluation work so nothing slips between visits.",
            ),
          },
        ]}
        visual={
          <PhotoFrame
            src={s3Media("girl-farmer-tablet-field.jpg")}
            alt={t(
              "Product developer entering trial data on a tablet in the field",
            )}
            width={1800}
            height={1201}
            caption={t(
              "Log trials on any device, then sync to the rest of the team.",
            )}
          />
        }
        background="white"
      />

      <StakeholderSection
        id="partners-growers"
        number="02"
        role={t("Partners, Dealers & Growers")}
        title={t.rich("Give partners<br/>a reason to back<br/>the variety.", { br })}
        text={t(
          "Suppliers, dealers, and growers see how a variety performed without needing to use the app. SeedSense emails them trial maps and evaluation reports automatically.",
        )}
        benefits={[
          {
            title: t("Automated trial map emails"),
            text: t(
              "Send maps to farmers, supplier reps, and dealer contacts in one step.",
            ),
          },
          {
            title: t("Results they can read"),
            text: t(
              "Scores, photos, and notes go out as professional reports, not spreadsheet dumps.",
            ),
          },
          {
            title: t("The right people, every time"),
            text: t(
              "Choose who receives which report so partners and growers stay in the loop without inbox noise.",
            ),
          },
        ]}
        visual={
          <PhoneFrame
            src={s3Media("email.jpeg")}
            alt={t(
              "SeedSense email settings for sending trial maps to farmers and supplier reps",
            )}
            width={828}
            height={1792}
          />
        }
        reversed
        background="cream"
      />

      <StakeholderSection
        id="sales-managers"
        number="03"
        role={t("Sales Managers")}
        title={t.rich("See what actually works.<br/>Decide what to sell next.", { br })}
        text={t(
          "Every trial your company runs ends up in one catalog, organized by variety. See which lines perform, compare the strongest candidates, and choose what belongs in your next offering.",
        )}
        benefits={[
          {
            title: t("The full record of every variety"),
            text: t(
              "Every recorded trial rolls up to the variety: total trials, completed evaluations, average score, and maturity.",
            ),
          },
          {
            title: t("A shortlist in a few filters"),
            text: t(
              "Narrow the catalog by crop, region, and performance instead of hunting through old spreadsheets.",
            ),
          },
          {
            title: t("Proof before you commit"),
            text: t(
              "Put two lines next to each other, with scores, maps, charts, and photos, and pick what to promote next.",
            ),
          },
        ]}
        visual={
          <BrowserFrame>
            <Image
              src={s3Media("variety-compare-overview.png")}
              alt={t(
                "SeedSense web app comparing two varieties side by side with aggregated scores",
              )}
              width={1600}
              height={861}
              sizes="(max-width: 1024px) 90vw, 520px"
              className="block h-auto w-full"
            />
          </BrowserFrame>
        }
        background="white"
      />

      <ContactCta />
    </>
  );
}
