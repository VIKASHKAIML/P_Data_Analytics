import { motion } from "framer-motion";
import { projects } from "../data/profile";

export default function Projects() {
  return (
    <section id="projects" className="bg-ink py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <p className="eyebrow mb-4">PROJECTS</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-14">
          Selected work.
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              className="group bg-surface border border-line rounded-2xl p-7 hover:border-cyan/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-cyan">{p.tag}</span>
                <span className="text-xs text-mist font-mono">{p.duration}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-white group-hover:text-cyan transition-colors">
                {p.title}
              </h3>
              <p className="mt-3 text-mist text-sm leading-relaxed">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="text-xs text-white/80 bg-surface2 border border-line rounded-full px-3 py-1"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
