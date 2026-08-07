import { motion } from "framer-motion";
import { experience } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience" className="bg-ink py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <p className="eyebrow mb-4">WORK EXPERIENCE</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-14">
          Where I've applied it.
        </h2>

        <div className="space-y-10">
          {experience.map((job, i) => (
            <motion.div
              key={job.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="grid md:grid-cols-[220px_1fr] gap-6 border-l-2 border-line pl-8 relative"
            >
              <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-ink border-2 border-cyan" />
              <div>
                <p className="text-cyan font-mono text-sm">{job.duration}</p>
                <p className="text-mist text-sm mt-1">{job.org}</p>
              </div>
              <div>
                <h3 className="text-white font-display text-xl font-semibold">{job.title}</h3>
                <ul className="mt-3 space-y-2">
                  {job.points.map((p) => (
                    <li key={p} className="text-mist text-sm leading-relaxed flex gap-3">
                      <span className="text-cyan">—</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
