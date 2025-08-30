"use client";
import { motion } from "framer-motion";

export function Hero() {
  return (
    <section id="home" className="container-section pt-16 md:pt-24 pb-12 md:pb-24">
      <div className="grid md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Enterprise-grade Hosting & Cloud Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 max-w-2xl"
          >
            CLOUDnTECH delivers scalable, secure, and reliable cloud solutions. Built for teams that demand performance and uptime.
          </motion.p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" className="btn-primary">Get Started</a>
            <a href="#services" className="inline-flex items-center text-teal-400 hover:text-teal-300">Explore Services →</a>
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="card p-6">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-4 rounded-lg bg-white/5">
                <div className="text-3xl font-semibold text-white">99.99%</div>
                <div className="text-xs text-gray-400">Uptime SLA</div>
              </div>
              <div className="p-4 rounded-lg bg-white/5">
                <div className="text-3xl font-semibold text-white">24/7</div>
                <div className="text-xs text-gray-400">Support</div>
              </div>
              <div className="p-4 rounded-lg bg-white/5">
                <div className="text-3xl font-semibold text-white">Global</div>
                <div className="text-xs text-gray-400">Delivery</div>
              </div>
              <div className="p-4 rounded-lg bg-white/5">
                <div className="text-3xl font-semibold text-white">ISO</div>
                <div className="text-xs text-gray-400">Standards</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


