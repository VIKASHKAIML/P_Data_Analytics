import { useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../data/profile";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-ink py-28 border-t border-line">
      <div className="max-w-4xl mx-auto px-6">
        <p className="eyebrow mb-4">CONTACT</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-4">
          Let's work with data together.
        </h2>
        <p className="text-mist mb-12 max-w-xl">
          Open to Data Analyst roles and collaborations. Send a message and I'll get back to you directly.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            onSubmit={onSubmit}
            className="space-y-4"
          >
            <div>
              <label className="text-xs font-mono text-cyan uppercase tracking-wider">Name</label>
              <input
                required
                name="name"
                value={form.name}
                onChange={onChange}
                className="mt-2 w-full bg-surface border border-line rounded-lg px-4 py-3 text-white placeholder:text-mist/50 focus:outline-none focus:border-cyan"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-cyan uppercase tracking-wider">Email</label>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                className="mt-2 w-full bg-surface border border-line rounded-lg px-4 py-3 text-white placeholder:text-mist/50 focus:outline-none focus:border-cyan"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-cyan uppercase tracking-wider">Message</label>
              <textarea
                required
                name="message"
                value={form.message}
                onChange={onChange}
                rows={4}
                className="mt-2 w-full bg-surface border border-line rounded-lg px-4 py-3 text-white placeholder:text-mist/50 focus:outline-none focus:border-cyan resize-none"
                placeholder="Tell me about the opportunity..."
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-cyan text-ink font-semibold py-3 rounded-lg hover:brightness-110 transition disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send message"}
            </button>
            {status === "sent" && (
              <p className="text-cyan text-sm">Message sent — thank you. I'll reply soon.</p>
            )}
            {status === "error" && (
              <p className="text-amber text-sm">
                Couldn't reach the server. Make sure the backend is running, or email me directly.
              </p>
            )}
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="bg-surface border border-line rounded-2xl p-6">
              <p className="text-xs font-mono text-cyan uppercase tracking-wider mb-3">Direct</p>
              <a href={`mailto:${profile.email}`} className="block text-white hover:text-cyan transition-colors">
                {profile.email}
              </a>
              <p className="text-mist text-sm mt-1">{profile.phone}</p>
              <p className="text-mist text-sm mt-1">{profile.location}</p>
            </div>
            <div className="bg-surface border border-line rounded-2xl p-6">
              <p className="text-xs font-mono text-cyan uppercase tracking-wider mb-3">Elsewhere</p>
              <div className="flex flex-col gap-2">
                <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="text-white hover:text-cyan transition-colors text-sm">LinkedIn ↗</a>
                <a href={profile.links.github} target="_blank" rel="noreferrer" className="text-white hover:text-cyan transition-colors text-sm">GitHub ↗</a>
                <a href={profile.links.hackerrank} target="_blank" rel="noreferrer" className="text-white hover:text-cyan transition-colors text-sm">HackerRank ↗</a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
