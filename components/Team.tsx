"use client";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const stats = [
  { label: "Consultants", value: "250+" },
  { label: "Global Clients", value: "80+" },
  { label: "Countries", value: "12" },
  { label: "Delivery Centers", value: "5" },
];

export function Team() {
  return (
    <section id="team" className="container-section py-16 md:py-24">
      <SectionHeading title="Team Strength" subtitle="Our bench strength and delivery scale." />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="card p-6 text-center"
          >
            <div className="text-3xl font-semibold text-white">{s.value}</div>
            <div className="text-sm text-gray-400 mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}


