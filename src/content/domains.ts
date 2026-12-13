import type { Domain } from "./types";

export const domains: Domain[] = [
  {
    id: "backend",
    number: "01",
    title: "Backend",
    copy: "Python services for Apna Mart's store-expansion platform: REST APIs on PostgreSQL, Redis caching, asynchronous jobs over a RabbitMQ event bus and media on S3. They run a three-level approval workflow and a 32-step store-opening process.",
    tags: ["Python", "PostgreSQL", "RabbitMQ", "Redis"],
  },
  {
    id: "ai-engineering",
    number: "02",
    title: "AI engineering",
    copy: "Models put to work inside products: retrieval over user documents, speech-to-text subtitling, and the plumbing between a prompt and an answer someone can trust.",
    tags: ["OpenAI API", "RAG", "Pinecone", "Whisper"],
  },
  {
    id: "systems",
    number: "03",
    title: "Systems",
    // TODO(Saurabh): little resume evidence for the design's "C++, Rust, Linux,
    // profiling" row. Rust and Profiling stay out until a project backs them.
    copy: "The layer underneath: concurrency, memory and where the milliseconds go. Currently going deeper here, starting with Go tooling and C++.",
    tags: ["Go", "C++", "Concurrency"],
  },
];
