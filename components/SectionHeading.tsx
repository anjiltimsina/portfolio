"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
    >
      <p className="font-mono text-[12px] tracking-widest uppercase text-teal mb-3">
        {`// ${eyebrow}`}
      </p>
      <h2 className="font-display font-semibold text-[clamp(1.6rem,3.2vw,2.4rem)] tracking-tight text-ink">
        {title}
      </h2>
    </motion.div>
  );
}
