import { notFound } from "next/navigation";
import {
  Button,
  Container,
  Metric,
  SectionHeading,
  Tag,
} from "@/components/ui/Foundations";
import ThemeToggle from "@/components/ThemeToggle";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Design preview",
  robots: { index: false, follow: false },
};

export default function DesignPreview() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className="ds-page min-h-screen">
      <Container className="ds-section space-y-16">
        <div className="flex items-center justify-between gap-4">
          <span className="ds-eyebrow">Local design preview</span>
          <ThemeToggle />
        </div>
        <div className="space-y-5">
          <p className="ds-eyebrow">Engineering · Operations</p>
          <h1 className="ds-display max-w-4xl">
            Building systems. Connecting people.
          </h1>
          <p className="ds-copy">
            An editorial foundation for work across technology, programs, and
            people.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/">Return home</Button>
            <Button href="/#contact" variant="secondary">
              Get in touch
            </Button>
          </div>
        </div>
        <SectionHeading
          eyebrow="A foundation for both pathways"
          title="Work with purpose"
          description="A flexible system for clear stories, credible details, and a distinctly personal point of view."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <article className="ds-card rounded-xl border p-7">
            <p className="ds-eyebrow">01 / Engineering & AI</p>
            <h3 className="ds-subheading mt-4">Thoughtful technology</h3>
            <p className="ds-copy mt-3">
              Backend systems, full-stack products, and practical applications
              of AI.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Tag>Backend</Tag>
              <Tag>AI</Tag>
            </div>
          </article>
          <article className="ds-card rounded-xl border p-7">
            <p className="ds-eyebrow">02 / Operations & Leadership</p>
            <h3 className="ds-subheading mt-4">People and delivery</h3>
            <p className="ds-copy mt-3">
              Coordinating programs, teams, and international experiences.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Tag>Programs</Tag>
              <Tag>Leadership</Tag>
            </div>
          </article>
        </div>
        <div className="ds-border grid gap-8 border-t pt-8 sm:grid-cols-3">
          <Metric
            value="700+"
            label="Users served by systems supported by PACCAR data sources"
          />
          <Metric
            value="35+"
            label="Annual Green River College programs and events"
          />
          <Metric
            value="130+"
            label="Candidate interviews at Expo 2020 Dubai"
          />
        </div>
      </Container>
    </main>
  );
}
