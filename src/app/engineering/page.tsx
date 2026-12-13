import type { Metadata } from "next";
import styles from "./engineering.module.css";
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
import Hero from "@/components/engineering/Hero";
import DomainRow from "@/components/engineering/DomainRow";
import ProjectTable from "@/components/engineering/ProjectTable";
import ClipGrid from "@/components/mobile/ClipGrid";
import { profile } from "@/content/profile";
import { engineeringProjects } from "@/content/projects";
import { domains } from "@/content/domains";
import { clips } from "@/content/clips";
import { stack } from "@/content/stack";
import { experience } from "@/content/experience";

export const metadata: Metadata = {
  title: "Engineering",
  description:
    "Saurabh Dhingra — backend and AI engineer at Apna Mart. Python and Go services, event-driven jobs over RabbitMQ and Kafka, and retrieval pipelines on top of LLMs.",
  alternates: { canonical: "/engineering" },
};

const nav = [
  { label: "domains", href: "#domains" },
  { label: "work", href: "#work" },
  { label: "experience", href: "#experience" },
  { label: "contact", href: "#contact" },
];

const count = (n: number) => String(n).padStart(2, "0");

export default function EngineeringPage() {
  const featured = engineeringProjects.filter((project) => project.featured);

  return (
    <div className={`${themes.engineering} ${themes.page}`}>
      <PersonJsonLd jobTitle="Software engineer" path="/engineering" />
      <SiteHeader
        brand="saurabh.dhingra / engineering"
        nav={nav}
        trailing={{ label: "mobile →", href: "/" }}
        ruled
      />

      <main>
        <Hero />

        <Section id="domains" eyebrow={`domains — ${count(domains.length)}`} eyebrowCase="lower">
          <div>
            {domains.map((domain) => (
              <DomainRow key={domain.id} domain={domain} />
            ))}
          </div>
        </Section>

        <Section id="work" eyebrow={`selected_work — ${count(featured.length)}`} eyebrowCase="lower">
          <ProjectTable projects={featured} />
        </Section>

        {clips.engineering.length > 0 && (
          <Section
            id="experiments"
            eyebrow={`experiments — ${count(clips.engineering.length)}`}
            eyebrowCase="lower"
          >
            <ClipGrid clips={clips.engineering} ratio="16 / 10" />
          </Section>
        )}

        <Section
          id="experience"
          eyebrow={`experience — ${count(experience.length)}`}
          eyebrowCase="lower"
        >
          <ExperienceList variant="engineering" />
        </Section>

        <section className={styles.twoUpSection}>
          <div className={styles.twoUp}>
            <div id="stack">
              <Reveal>
                <p className={styles.blockEyebrow}>stack</p>
                <TagRow>
                  {stack.engineering.map((item) => (
                    <Tag key={item} variant="filled">
                      {item}
                    </Tag>
                  ))}
                </TagRow>
              </Reveal>
            </div>
            <div>
              <Reveal>
                <p className={styles.blockEyebrow}>education</p>
              </Reveal>
              <EducationList />
            </div>
          </div>
        </section>

        <Section id="contact" eyebrow="contact" eyebrowCase="lower">
          <ContactBlock
            variant="engineering"
            heading="Hiring for backend, AI or systems?"
            copy="Open to backend, AI and systems work — and the occasional hard problem."
            email={profile.email}
            subject="Hello from your portfolio"
            primaryLabel="mailto()"
          />
        </Section>
      </main>

      <SiteFooter lowercase />
    </div>
  );
}
