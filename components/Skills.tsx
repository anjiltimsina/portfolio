"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const groups = [
  {
    name: "Languages",
    items: ["Python", "SQL", "JavaScript", "HTML/CSS"],
  },
  {
    name: "Backend",
    items: ["FastAPI", "REST APIs", "Authentication", "PostgreSQL", "SQLAlchemy", "Docker", "Redis"],
  },
  {
    name: "AI / ML / DL",
    items: ["Machine Learning", "Deep Learning", "NLP", "LLMs", "RAG", "Embeddings", "Prompt Engineering"],
    highlight: true,
  },
  {
    name: "LLM Tooling",
    items: ["LangChain", "Vector Databases", "Fine-tuning", "Retrieval Pipelines"],
    highlight: true,
  },
  {
    name: "MLOps / Infra",
    items: ["Git / GitHub", "Linux", "Vercel", "Render", "Docker Compose", "API Integration"],
  },
  {
    name: "Other",
    items: ["Problem Solving", "Product Building", "Technical Research"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="px-6 sm:px-8 py-24 sm:py-32 border-t border-border bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="skills" title="The stack behind the systems" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {groups.map((g, i) => (
            <motion.div
              key={g.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className={`rounded-xl border p-5 ${
                g.highlight
                  ? "border-teal-dim bg-teal-dim/[0.07]"
                  : "border-border bg-surface/60"
              }`}
            >
              <h3
                className={`font-mono text-[12px] uppercase tracking-wide mb-4 ${
                  g.highlight ? "text-teal" : "text-ink-faint"
                }`}
              >
                {g.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="text-[13px] px-2.5 py-1 rounded-md border border-border/80 text-ink-muted bg-base/40"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
