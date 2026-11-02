import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

export default function EducationSection() {
  return (
    <section id="education" className="section-shell border-b border-[color:var(--border)] py-20 sm:py-24">
      <Container>
        <SectionHeading
          number="07"
          eyebrow="Education"
          title={<>Where I <span className="serif-accent">studied</span></>}
        />

        <Card className="mt-16 p-8 sm:p-10">
          <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-neutral-500">
                Education
              </p>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight">
                {profile.education.degree}
              </h3>
              <p className="mt-4 text-lg text-[color:var(--muted-foreground)]">
                {profile.education.institution}
              </p>
          </div>
        </Card>
      </Container>
    </section>
  );
}
