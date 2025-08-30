"use client";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const sapModules = [
  "SAP FICO",
  "SAP HCM/SuccessFactors",
  "SAP MM",
  "SAP SD",
  "SAP PP",
  "SAP ABAP",
];

const salesforceModules = [
  "Sales Cloud",
  "Service Cloud",
  "Marketing Cloud",
  "CPQ",
  "Platform/Lightning",
];

export function Modules() {
  return (
    <section id="modules" className="container-section py-16 md:py-24">
      <SectionHeading title="Modules" subtitle="Core capability areas across SAP & Salesforce." />
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card p-6"
        >
          <h3 className="text-xl text-white">SAP</h3>
          <ul className="mt-3 space-y-2 list-disc list-inside text-gray-300">
            {sapModules.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card p-6"
        >
          <h3 className="text-xl text-white">Salesforce</h3>
          <ul className="mt-3 space-y-2 list-disc list-inside text-gray-300">
            {salesforceModules.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}


