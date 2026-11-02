import type { SkillCategory } from "@/types";

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "jQuery",
      "React.js",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "Material UI",
    ],
  },
  {
    category: "Backend & APIs",
    skills: ["Python", "FastAPI", "Django", "DRF", "REST APIs", "gRPC"],
  },
  {
    category: "Databases",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Redis",
      "RabbitMQ",
      "MongoDB",
      "Pinecone",
      "pgvector",
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      "Docker",
      "Kubernetes",
      "GCP",
      "GCS",
      "Terraform",
      "CI/CD",
      "AWS EC2/Lambda/S3",
    ],
  },
  {
    category: "AI Technologies",
    skills: [
      "RAG",
      "Agentic RAG",
      "LangChain",
      "LangGraph",
      "Multi-Agent Orchestration",
      "MCP",
    ],
  },
  {
    category: "Testing & Delivery",
    skills: ["Git", "GitHub Actions", "pytest", "Postman", "CodeRabbit"],
  },
];
