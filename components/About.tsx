"use client";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="container-section py-16 md:py-24">
              <SectionHeading title="About CLOUDnTECH" subtitle="Placeholder for Introduction & Vision. Provide your content and we will plug it in." />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="card p-6 md:p-8"
      >
        <p>
          We are a global consulting and cloud services partner focused on enterprise-grade delivery and measurable outcomes.
        </p>
      </motion.div>
    </section>
  );
}


