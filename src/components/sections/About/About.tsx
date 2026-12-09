import { Gauge, GitBranch, Users } from "lucide-react";

import Badge from "@/components/ui/Badge";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import ProfileSnapshot from "./ProfileSnapshot";

const storyTags = [
  "Backend Architecture",
  "Microservices",
  "AI / RAG",
  "Multi-Tenant RBAC",
  "Performance Optimization",
  "CI/CD",
];

const impactBlocks = [
  {
    title: "From architecture to production",
    description:
      "I take features from initial architecture through implementation and deployment, like a Next.js admin application shipped to production on AWS EC2.",
    icon: GitBranch,
  },
  {
    title: "Performance with measurable outcomes",
    description:
      "Recent work cut document review time from ~12 hours to under 1 hour and reduced page load times by up to 40% on large datasets.",
    icon: Gauge,
  },
  {
    title: "Reliable, reviewable delivery",
    description:
      "I set up testing and code-review checkpoints and GitHub Actions workflows so releases are consistent and teams can ship with confidence.",
    icon: Users,
  },
];

export default function AboutSection() {
  const snapshot = [
    { label: "Based In", value: "Pakistan" },
    { label: "Experience", value: "5+ years" },
    { label: "Focus", value: "Backend systems · AI/RAG pipelines · Full stack architecture" },
    { label: "Availability", value: "Remote · Global" },
    { label: "Email", value: profile.contact.email },
  ];

  return (
    <section id="about" className="section-shell border-b border-[color:var(--border)] py-20 sm:py-24">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_0.92fr] lg:items-start">
          <div>
            <SectionHeading
              number="02"
              eyebrow="About"
              title={<>Engineering judgment for <span className="serif-accent">real products</span></>}
            />
            <div className="mt-14 max-w-3xl space-y-8">
              <p className="text-3xl font-medium leading-tight tracking-tight text-[color:var(--foreground)]">
                I build scalable backends and cloud-hosted systems where reliability matters: RESTful APIs, asynchronous microservices, AI/RAG pipelines, and interfaces that teams can operate after launch.
              </p>
              <p className="text-lg leading-8 text-[color:var(--muted-foreground)]">
                At WAMO LABS I build AI/RAG pipelines with multi-agent evaluation and SQS-based messaging between microservices. At Techfy I restructured a Django application into a multi-tenant RBAC architecture and led frontend development of a Next.js admin application. The common thread is practical engineering: automate workflows, improve system behavior, and leave teams with software they can trust.
              </p>
              <p className="text-lg leading-8 text-[color:var(--muted-foreground)]">
                I work across Python, Django, FastAPI, React, and Next.js, and I ship with Docker, AWS, Git, and CI/CD, with a focus on maintainable code and production-ready solutions.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              {storyTags.map((tag) => (
                <Badge key={tag} className="uppercase tracking-[0.22em]">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-0 border-t border-[color:var(--border)]">
            {impactBlocks.map((block) => {
              const Icon = block.icon;

              return (
                <div key={block.title} className="grid grid-cols-[48px_1fr] gap-6 border-b border-[color:var(--border)] py-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[color:var(--border)] bg-white/[0.03] text-[color:var(--accent)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">
                      {block.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-[color:var(--muted-foreground)]">
                      {block.description}
                    </p>
                  </div>
                </div>
              );
            })}
            <ProfileSnapshot items={snapshot} />
          </div>
        </div>
      </Container>
    </section>
  );
}
