"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";

const links = [
  {
    label: "Email",
    value: "anjiltimsina1234@gmail.com",
    href: "mailto:anjiltimsina1234@gmail.com",
    icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/anjiltimsina",
    href: "https://github.com/anjiltimsina",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "in/anjil-timsina",
    href: "https://www.linkedin.com/in/anjil-timsina-a45838297/",
    icon: Linkedin,
  },
  {
    label: "WhatsApp",
    value: "+977 976-555-8344",
    href: "https://wa.me/9779765558344",
    icon: MessageCircle,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="px-6 sm:px-8 py-24 sm:py-32 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="font-mono text-[12px] tracking-widest uppercase text-teal mb-3"
        >
          {"// contact"}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-display font-semibold text-[clamp(1.8rem,4.2vw,3rem)] leading-tight tracking-tight text-ink max-w-2xl"
        >
          Building something worth talking about? Let&rsquo;s talk.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 text-[16px] text-ink-muted max-w-xl"
        >
          Open to backend and AI/ML roles, collaborations, and interesting
          problems. Pick whatever channel works for you.
        </motion.p>

        <div className="grid sm:grid-cols-2 gap-4 mt-12">
          {links.map((l, i) => (
            <motion.a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-surface/60 px-5 py-4 hover:border-teal-dim hover:bg-teal-dim/[0.06] transition-colors"
            >
              <span className="flex items-center gap-3.5">
                <span className="w-9 h-9 rounded-lg bg-surface-2 border border-border flex items-center justify-center text-ink-muted group-hover:text-teal group-hover:border-teal-dim transition-colors">
                  <l.icon size={16} />
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-wide text-ink-faint">
                    {l.label}
                  </span>
                  <span className="block text-[14px] text-ink">{l.value}</span>
                </span>
              </span>
              <span className="text-ink-faint group-hover:text-teal group-hover:translate-x-0.5 transition-all font-mono text-[14px]">
                →
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
