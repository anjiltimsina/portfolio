"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Smartphone } from "lucide-react";
import SectionHeading from "./SectionHeading";

const projects = [
  {
    method: "GET",
    path: "/projects/jachao",
    name: "Jachao — AI Healthcare Platform",
    description:
      "An AI-powered healthcare platform for Nepali users, providing symptom assessment, AI-assisted health guidance, lab report analysis, menstrual wellness support, first aid assistance, and personalized health recommendations.",
    
    stack: [
      "FastAPI",
      "Gemini LLM",
      "Prompt Engineering",
      "OCR",
      "PostgreSQL",
      "REST APIs",
      "AI Workflow Orchestration",
    ],
    status: "Production-focused MVP · multiple AI health modules live",
    links: [
      {
        label: "Website",
        href: "https://www.jachaoo.com/",
        icon: ExternalLink,
      },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.jachao.app&hl=en",
        icon: Smartphone,
      },
    ],
  },
  {
    method: "POST",
    path: "/projects/kyc-intelligence",
    name: "AI KYC Verification System",
    description:
      "An AI-powered document verification backend that automates identity verification by extracting, validating, and structuring information from Nepali citizenship cards, PAN cards, driving licenses, and live selfie verification.",
    stack: [
      "FastAPI",
      "EasyOCR",
      "Computer Vision",
      "Document Layout Analysis",
      "Face Verification",
      "PostgreSQL",
      "Confidence Scoring",
    ],
    status: "Production-ready backend · automated parsing & identity workflows",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/anjiltimsina/kyc-intelligence-platform",
        icon: Github,
      },
    ],
  },
  {
    method: "GET",
    path: "/projects/food-delivery-api",
    name: "Food Delivery API",
    description:
      "A scalable backend REST API for a food delivery platform, supporting user authentication, restaurant management, menu management, order processing, and role-based access control.",
    stack: [
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "JWT Auth",
      "Docker",
      "REST APIs",
      "RBAC",
    ],
    status: "Modular backend · secure auth & clean API architecture",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/anjiltimsina/food-delivery-api",
        icon: Github,
      },
      { label: "Live API Docs",
        href: "https://food-delivery-api-y0jq.onrender.com/docs",
        icon: ExternalLink },
    ],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="px-6 sm:px-8 py-24 sm:py-32 border-t border-border"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="projects" title="Systems I've shipped" />

        <div className="mt-12 space-y-6">
          {projects.map((p, i) => (
            <motion.article
              key={p.path}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="group rounded-xl border border-border bg-surface/60 hover:border-teal-dim/70 transition-colors overflow-hidden"
            >
              <div className="flex items-center gap-3 px-5 sm:px-6 py-3.5 border-b border-border bg-surface-2/50 font-mono text-[12px] sm:text-[13px]">
                <span
                  className={`px-2 py-0.5 rounded font-medium ${
                    p.method === "GET"
                      ? "text-teal bg-teal-dim/30"
                      : "text-amber bg-amber-dim/30"
                  }`}
                >
                  {p.method}
                </span>

                <span className="text-ink-muted truncate">{p.path}</span>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="font-display font-semibold text-[19px] sm:text-[21px] text-ink">
                  {p.name}
                </h3>

                <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-relaxed text-ink-muted max-w-3xl">
                  {p.description}
                </p>


                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="text-[12px] font-mono px-2.5 py-1 rounded-md border border-border/80 text-ink-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-border/70">
                  <p className="font-mono text-[12.5px] text-ink-faint flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal" />
                    {p.status}
                  </p>

                  <div className="flex items-center gap-4">
                    {p.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[13px] text-ink hover:text-teal transition-colors"
                      >
                        <l.icon size={14} />
                        {l.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}