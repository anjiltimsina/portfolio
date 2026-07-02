"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const education = [
  {
    title: "B.E. in Computer Engineering",
    place: "Pulchowk Campus, Institute of Engineering",
    note: "Undergraduate · in progress",
  },
];

const experience = [
  {
    title: "Building Jachao",
    note: "AI healthcare platform for Nepali users — from architecture to deployment.",
  },
  {
    title: "Backend Development",
    note: "Designing and shipping production APIs with FastAPI, PostgreSQL, and Docker.",
  },
  {
    title: "AI/ML Experimentation & Deployment",
    note: "Applied research into LLM pipelines, RAG systems, and computer vision, taken through to deployed workflows.",
  },
];

export default function Journey() {
  return (
    <section id="journey" className="px-6 sm:px-8 py-24 sm:py-32 border-t border-border bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="journey" title="Education & experience" />

        <div className="grid md:grid-cols-2 gap-12 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-mono text-[12px] uppercase tracking-wide text-ink-faint mb-5">
              Education
            </h3>
            <div className="space-y-6 border-l border-border pl-6">
              {education.map((e) => (
                <div key={e.title} className="relative">
                  <span className="absolute -left-[27px] top-1.5 w-2 h-2 rounded-full bg-teal" />
                  <h4 className="font-display font-semibold text-[16px] text-ink">{e.title}</h4>
                  <p className="text-[14px] text-ink-muted mt-1">{e.place}</p>
                  <p className="font-mono text-[12px] text-ink-faint mt-1">{e.note}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-mono text-[12px] uppercase tracking-wide text-ink-faint mb-5">
              Experience
            </h3>
            <div className="space-y-6 border-l border-border pl-6">
              {experience.map((e) => (
                <div key={e.title} className="relative">
                  <span className="absolute -left-[27px] top-1.5 w-2 h-2 rounded-full bg-amber" />
                  <h4 className="font-display font-semibold text-[16px] text-ink">{e.title}</h4>
                  <p className="text-[14px] text-ink-muted mt-1 leading-relaxed">{e.note}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
