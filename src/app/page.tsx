import type { Metadata } from "next";
import styles from "./page.module.css";
import themes from "@/styles/themes.module.css";
import SiteHeader from "@/components/shared/SiteHeader";
import PersonJsonLd from "@/components/shared/PersonJsonLd";
import SiteFooter from "@/components/shared/SiteFooter";
import Section from "@/components/shared/Section";
import Reveal from "@/components/shared/Reveal";
import Tag, { TagRow } from "@/components/shared/Tag";
import ExperienceList from "@/components/shared/ExperienceList";
import EducationList from "@/components/shared/EducationList";
import ContactBlock from "@/components/shared/ContactBlock";
import Hero from "@/components/mobile/Hero";
import FactStrip from "@/components/mobile/FactStrip";
import ProjectCard from "@/components/mobile/ProjectCard";
import ClipGrid from "@/components/mobile/ClipGrid";
import { profile } from "@/content/profile";
import { mobileProjects } from "@/content/projects";
import { clips } from "@/content/clips";
import { stack } from "@/content/stack";

export const metadata: Metadata = {
  title: { absolute: "Saurabh Dhingra · Mobile developer" },
  description:
    "Saurabh Dhingra — mobile developer at Apna Mart shipping iOS and Android in production. Live Activities and Android Live Updates, offline-first field apps, and in-app payments.",
  alternates: { canonical: "/" },
};

const nav = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

export default function MobilePage() {
  const featured = mobileProjects.filter((project) => project.featured);
  const count = String(featured.length).padStart(2, "0");

  return (
    <div className={`${themes.mobile} ${themes.page}`}>
      <PersonJsonLd jobTitle="Mobile application developer" path="/" />
      <SiteHeader
        brand={profile.name}
        nav={nav}
        trailing={{ label: "Engineering →", href: "/engineering" }}
      />

      <main>
        <Hero />

        <FactStrip />

        <Section
          id="work"
          eyebrow={
            <>
              01 — Selected work <span className={styles.count}>{count}</span>
            </>
          }
        >
          <div className={styles.workGrid}>
            {featured.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </Section>

        {clips.mobile.length > 0 && (
          <Section id="experiments" eyebrow="02 — Side experiments">
            <ClipGrid clips={clips.mobile} ratio="9 / 16" />
          </Section>
        )}

        <Section id="experience" eyebrow="03 — Experience">
          <ExperienceList variant="mobile" />
        </Section>

        <section className={styles.twoUpSection}>
          <div className={styles.twoUp}>
            <div id="stack">
              <Reveal>
                <p className={styles.blockEyebrow}>04 — Stack</p>
                <TagRow>
                  {stack.mobile.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </TagRow>
              </Reveal>
            </div>
            <div>
              <Reveal>
                <p className={styles.blockEyebrow}>05 — Education</p>
              </Reveal>
              <EducationList />
            </div>
          </div>
        </section>

        <Section id="contact" eyebrow="06 — Contact">
          <ContactBlock
            variant="mobile"
            heading="Building something mobile? Say hello."
            copy="Open to product work and interesting problems on Android or iOS."
            email={profile.email}
            subject="Hello from your portfolio"
            primaryLabel={profile.email}
            resumeHref={profile.resumes.mobile}
            showSocials
          />
        </Section>
      </main>

      <SiteFooter />
    </div>
  );
}
