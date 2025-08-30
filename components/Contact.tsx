"use client";
import { useState } from "react";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    console.log("contact_submit", payload);
    setStatus("Submitted. We'll contact you shortly.");
  }

  return (
    <section id="contact" className="container-section py-16 md:py-24">
      <SectionHeading title="Contact" subtitle="Reach us for engagements and partnerships." />
      <div className="grid md:grid-cols-2 gap-8">
        <div className="card p-6">
          <div className="space-y-2 text-gray-300">
            <div>
              <span className="text-gray-400">Email:</span> contact@cloudntech.com
            </div>
            <div>
              <span className="text-gray-400">Phone:</span> +1 (555) 123-4567
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="card p-6 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm text-gray-300">Name</label>
            <input id="name" name="name" required className="mt-1 w-full rounded-md bg-white/5 border border-white/10 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm text-gray-300">Email</label>
            <input type="email" id="email" name="email" required className="mt-1 w-full rounded-md bg-white/5 border border-white/10 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm text-gray-300">Message</label>
            <textarea id="message" name="message" rows={4} className="mt-1 w-full rounded-md bg-white/5 border border-white/10 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>
          <button className="btn-primary" type="submit">Send</button>
          {status && <p className="text-teal-400 text-sm">{status}</p>}
        </form>
      </div>
    </section>
  );
}


