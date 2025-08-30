"use client";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const services = [
  "Cloud & IT",
  "HR Consulting",
  "Project Management",
  "Workforce Transformation",
  "SAP Training",
  "Salesforce",
  "SAP FICO",
];

export function Services() {
  return (
    <section id="services" className="container-section py-16 md:py-24">
      <SectionHeading title="Services" subtitle="Solutions tailored for scale, security, and speed." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="card p-6 hover:bg-white/5 transition"
          >
            <h3 className="text-xl font-semibold text-white">{s}</h3>
            <p className="mt-2 text-sm text-gray-400">Short description placeholder.</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


