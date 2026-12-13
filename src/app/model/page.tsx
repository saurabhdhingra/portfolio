import type { Metadata } from "next";
import themes from "@/styles/themes.module.css";
import SiteHeader from "@/components/shared/SiteHeader";
import Section from "@/components/shared/Section";
import ContactBlock from "@/components/shared/ContactBlock";
import Hero from "@/components/model/Hero";
import Folio from "@/components/model/Folio";
import Digitals from "@/components/model/Digitals";
import Stats from "@/components/model/Stats";
import { profile } from "@/content/profile";
import { model } from "@/content/model";

// Unlinked, non-indexed page — reachable only by direct URL (plan §4.3, §7).
export function generateMetadata(): Metadata {
  return {
    title: "saurabh dhingra",
    robots: { index: false, follow: false },
  };
}

const nav = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Digitals", href: "#digitals" },
  { label: "Stats", href: "#stats" },
  { label: "Booking", href: "#booking" },
];

export default function ModelPage() {
  const bookingEmail = model.bookingEmail ?? profile.email;
  const instagram = model.instagram
    ? { label: "Instagram", href: model.instagram, external: true }
    : undefined;

  return (
    <div className={`${themes.model} ${themes.page}`}>
      <SiteHeader brand="saurabh dhingra" nav={nav} trailing={instagram} ruled />

      <main>
        <Hero />

        <Section id="portfolio" eyebrow="Portfolio">
          <Folio />
        </Section>

        <Section id="digitals" eyebrow="Digitals">
          <Digitals />
        </Section>

        <Section id="stats" eyebrow="Stats">
          <Stats />
        </Section>

        <Section id="booking" eyebrow="Booking">
          <ContactBlock
            variant="model"
            heading="Enquiries welcome."
            copy=""
            email={bookingEmail}
            subject="Booking enquiry"
            primaryLabel="Send enquiry"
          />
        </Section>
      </main>
    </div>
  );
}
