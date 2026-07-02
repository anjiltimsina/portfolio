"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

const traceLines = [
  { t: "req", text: "POST /v1/pipeline/run" },
  { t: "kv", text: "  input      : \"symptoms, lab_report.pdf\"" },
  { t: "kv", text: "  stack      : [FastAPI, LangChain, PyTorch]" },
  { t: "kv", text: "  route      : ocr → embed → retrieve → generate" },
  { t: "status", text: "200 OK · 340ms" },
  { t: "res", text: "→ production-ready response, shipped." },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-center px-6 sm:px-8 pt-24 pb-16 grid-texture overflow-hidden"
    >
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
        {/* left: identity */}
        <div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative inline-block mb-7"
          >
            <div className="relative w-[104px] h-[104px] sm:w-[116px] sm:h-[116px] rounded-lg overflow-hidden border border-border bg-surface-2">
              <Image
                src="/images/anjil__.jpeg"
                alt="Anjil Timsina"
                fill
                sizes="120px"
                className="object-cover grayscale-[15%] contrast-[1.05]"
                priority
              />
            </div>
            {/* corner brackets — CV detection frame motif */}
            <span className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-teal rounded-tl-[3px]" />
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-teal rounded-tr-[3px]" />
            <span className="absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-teal rounded-bl-[3px]" />
            <span className="absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-teal rounded-br-[3px]" />
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] bg-base border border-teal-dim text-teal px-2 py-0.5 rounded-full"
            >
              person · 0.99
            </motion.span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="font-mono text-[13px] text-teal mb-5 flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
            available for opportunities
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display font-semibold text-[clamp(2.3rem,5.5vw,3.85rem)] leading-[1.05] tracking-tight text-ink"
          >
            Anjil Timsina
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-4 font-mono text-[14px] sm:text-[15px] text-amber"
          >
            AI/ML Builder · Backend Developer · Undergraduate Computer Engineer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-6 text-[16px] sm:text-[17px] leading-relaxed text-ink-muted max-w-xl"
          >
            I build AI-powered backend systems using LLMs, machine learning, and
            computer vision — turning models into production-ready applications
            for healthcare, identity verification, and real-world automation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 font-mono text-[13px] bg-teal text-base font-medium px-5 py-2.5 rounded-full hover:brightness-110 transition"
            >
              view projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 font-mono text-[13px] border border-border text-ink px-5 py-2.5 rounded-full hover:border-teal-dim hover:text-teal transition"
            >
              contact me
            </a>
            <div className="flex items-center gap-3 ml-1 text-ink-faint">
              <a href="https://github.com/anjiltimsina" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-teal transition-colors">
                <Github size={18} />
              </a>
              <a href="https://www.linkedin.com/in/anjil-timsina-a45838297/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-teal transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="mailto:anjiltimsina1234@gmail.com" aria-label="Email" className="hover:text-teal transition-colors">
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* right: signature API trace */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >
          <div className="rounded-xl border border-border bg-surface/80 backdrop-blur-sm shadow-[0_0_0_1px_rgba(79,209,197,0.04),0_20px_60px_-20px_rgba(0,0,0,0.6)] overflow-hidden">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-surface-2/60">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4a5568]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#4a5568]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#4a5568]" />
              <span className="ml-3 font-mono text-[11px] text-ink-faint">pipeline_trace.log</span>
            </div>
            <div className="p-5 font-mono text-[12.5px] sm:text-[13px] leading-[1.85]">
              {traceLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.28 }}
                  className={
                    line.t === "req"
                      ? "text-teal"
                      : line.t === "status"
                      ? "text-amber mt-1"
                      : line.t === "res"
                      ? "text-ink mt-1"
                      : "text-ink-muted"
                  }
                >
                  {line.text}
                </motion.div>
              ))}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 + traceLines.length * 0.28 }}
                className="inline-block w-2 h-3.5 bg-teal/80 align-middle animate-pulse ml-0.5"
              />
            </div>
          </div>
          <div className="absolute -z-10 -inset-6 bg-teal/5 blur-3xl rounded-full" />
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-ink-faint hover:text-teal transition-colors"
        aria-label="Scroll to about section"
      >
        <span className="font-mono text-[11px]">scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
