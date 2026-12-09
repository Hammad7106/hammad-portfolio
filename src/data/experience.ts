import type { ExperienceEntry } from "@/types";

export const experience: ExperienceEntry[] = [
  {
    title: "Software Engineer",
    company: "WAMO LABS",
    employmentType: "Full-time",
    location: "Lahore, Pakistan · On-site",
    startDate: "2025-04",
    summary:
      "Cut document review time from ~12 hours to under 1 hour with an AI/RAG pipeline and built fault-tolerant SQS messaging between microservices.",
    technologies: ["Python", "RAG", "LLM-as-a-Judge", "AWS SQS", "FastAPI", "Microservices"],
    highlights: [
      "Architected and implemented a Python-based AI/RAG pipeline using document chunking, vector retrieval, and multi-agent evaluation to automate information extraction and validation across 100+ business fields.",
      "Implemented an LLM-as-a-Judge approach using multiple specialized agent personas and majority voting to improve response reliability and reduce dependency on a single LLM.",
      "Reduced end-to-end document review and processing time from approximately 12 hours to under 1 hour, significantly minimizing manual effort and improving operational efficiency.",
      "Designed and implemented an AWS SQS-based asynchronous communication architecture connecting three microservices (Backend, Transcription, and Translation) for a multilingual platform.",
      "Integrated Dead Letter Queues (DLQs) and message-handling mechanisms to improve fault tolerance, isolate failed messages, and ensure reliable inter-service communication.",
      "Established testing and code-review checkpoints for full stack changes, improving confidence in production releases and creating clearer standards for AI-assisted implementation.",
    ],
  },
  {
    title: "Full Stack Software Engineer",
    company: "Techfy",
    employmentType: "Full-time",
    location: "Remote",
    startDate: "2023-01",
    endDate: "2025-04",
    summary:
      "Delivered a multi-tenant RBAC architecture and a production Next.js admin app with page loads up to 40% faster.",
    technologies: ["Django", "Next.js", "RBAC", "AWS EC2", "GitHub Actions", "CI/CD"],
    highlights: [
      "Restructured the Django application to support a multi-tenant, organization-based architecture, implementing Role-Based Access Control (RBAC) with Admin and Member roles to enable granular permissions and secure access management.",
      "Led end-to-end frontend development of an administrative application using Next.js, from initial architecture and implementation through production deployment on AWS EC2.",
      "Optimized Next.js application performance to handle large datasets, reducing page load times by up to 40% through improved data fetching, rendering strategies, and frontend optimizations.",
      "Implemented GitHub Actions workflows to automate build, validation, and deployment processes, streamlining CI/CD and improving release consistency.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company: "Devsinc",
    employmentType: "Contract",
    location: "On-site",
    startDate: "2021-07",
    endDate: "2022-12",
    summary:
      "Built and maintained backend services and REST APIs with Django REST Framework.",
    technologies: ["Python", "Django", "Django REST Framework", "REST APIs"],
    highlights: [],
  },
];
