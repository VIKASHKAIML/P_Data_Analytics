import { motion } from "framer-motion";
import { profile, competencies } from "../data/profile";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  return (
    <section id="about" className="bg-ink py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={fadeUp}
        >
          <p className="eyebrow mb-4">ABOUT</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
            From CSE (AI &amp; ML) fundamentals to hands-on data work.
          </h2>
          <p className="mt-6 text-mist leading-relaxed">{profile.summary}</p>

          <dl className="mt-8 grid grid-cols-2 gap-6 max-w-sm">
            <div>
              <dt className="text-xs font-mono text-cyan uppercase tracking-wider">Based in</dt>
              <dd className="mt-1 text-white text-sm">{profile.location}</dd>
            </div>
            <div>
              <dt className="text-xs font-mono text-cyan uppercase tracking-wider">Focus</dt>
              <dd className="mt-1 text-white text-sm">Data Analytics</dd>
            </div>
          </dl>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          className="bg-surface border border-line rounded-2xl p-8"
        >
          <p className="eyebrow mb-5">CORE COMPETENCIES</p>
          <ul className="space-y-3">
            {competencies.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm text-white/90">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                {c}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
