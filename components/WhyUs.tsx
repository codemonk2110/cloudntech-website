"use client";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const points = [
  { title: "Global Presence", desc: "Onshore, nearshore, offshore delivery capabilities." },
  { title: "Skilled Workforce", desc: "Certified experts across cloud, SAP, and Salesforce." },
  { title: "Industry Expertise", desc: "Deep domain knowledge across multiple industries." },
  { title: "Unique Methodology", desc: "Outcome-driven, transparent, and agile." },
];

export function WhyUs() {
  return (
    <section id="why" className="container-section py-16 md:py-24">
      <SectionHeading title="Why Choose Us" subtitle="What sets ClouDNTEch apart." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {points.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="card p-6"
          >
            <h3 className="text-xl text-white">{p.title}</h3>
            <p className="mt-2 text-sm text-gray-400">{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


