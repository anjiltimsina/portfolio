"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const facts = [
  { label: "based in", value: "Kathmandu, Nepal" },
  { label: "studying", value: "Computer Engineering, Pulchowk Campus" },
  { label: "focused on", value: "FastAPI · LLMs · RAG · Deployment" },
  { label: "currently building", value: "Jachao — AI healthcare platform" },
];

export default function About() {
  return (
    <section id="about" className="px-6 sm:px-8 py-24 sm:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="about" title="What I actually do" />

        <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-14 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-5 text-[16px] sm:text-[17px] leading-relaxed text-ink-muted max-w-2xl"
          >
            <p>
              I got into AI and machine learning because I wanted to build
              software that solves real problems, not just demo projects. Over
              time, I became especially interested in how models, APIs,
              databases, and deployment work together to create things people
              actually use.
            </p>
            <p>
              Right now I&rsquo;m deep into backend development, FastAPI,
              AI/ML/DL, LLM applications, RAG systems, and deployment
              workflows. I care about building things that are{" "}
              <span className="text-ink">technically solid</span>,{" "}
              <span className="text-ink">production-minded</span>, and
              actually useful for the people who end up depending on them.
            </p>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-xl border border-border bg-surface/60 divide-y divide-border"
          >
            {facts.map((f) => (
              <div key={f.label} className="px-5 py-4">
                <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-faint">
                  {f.label}
                </dt>
                <dd className="mt-1 text-[14.5px] text-ink">{f.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
