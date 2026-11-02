import type { EngineeringImpactItem } from "@/types";

export const impact: EngineeringImpactItem[] = [
  {
    title: "AI/RAG Document Pipeline",
    problem:
      "Extracting and validating information across 100+ business fields took around 12 hours of manual document review.",
    approach:
      "Built a Python RAG pipeline with document chunking and vector retrieval, then validated answers with an LLM-as-a-Judge setup: multiple specialized agent personas and majority voting.",
    technologies: ["Python", "RAG", "Vector Retrieval", "Multi-Agent Evaluation", "LLM-as-a-Judge"],
    impact:
      "Reduced end-to-end review and processing time from ~12 hours to under 1 hour, with more reliable responses and less dependency on a single LLM.",
  },
  {
    title: "Multi-Tenant Organization Platform",
    problem:
      "Users needed to create, join, and manage organizations with secure, organization-level data isolation.",
    approach:
      "Architected a multi-tenant Django REST Framework backend with Role-Based Access Control (Admin and Member roles) and RESTful APIs plus permission layers for membership, roles, and organization resources.",
    technologies: ["Next.js", "Django", "DRF", "PostgreSQL", "RBAC"],
    impact:
      "Delivered granular, organization-level permissions and secure access to organization-specific resources.",
  },
  {
    title: "Lingopal",
    problem:
      "A multilingual video platform of four interconnected applications needed reliable, ordered processing for uploads, transcription, translation, and voiceovers.",
    approach:
      "Implemented AWS SQS FIFO communication between three FastAPI microservices (Public API, Transcription, Translation) and a transcription-to-translation sync workflow running on asynchronous background jobs.",
    technologies: ["Next.js", "FastAPI", "Python", "AWS SQS", "PostgreSQL", "S3"],
    impact:
      "Edits to source transcriptions propagate automatically across translations in multiple languages without blocking user-facing operations.",
  },
];
