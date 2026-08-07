import { motion } from "framer-motion";
import { education, certifications, languages, interests } from "../data/profile";

export default function Education() {
  return (
    <section id="education" className="bg-surface py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14">
        <div>
          <p className="eyebrow mb-4">EDUCATION</p>
          <h2 className="font-display text-3xl font-semibold text-white mb-10">Academic background.</h2>
          <div className="space-y-6">
            {education.map((e, i) => (
              <motion.div
                key={e.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="border-l-2 border-line pl-5"
              >
                <p className="text-cyan font-mono text-xs">{e.duration}</p>
                <h3 className="text-white font-semibold mt-1">{e.title}</h3>
                <p className="text-mist text-sm mt-1">{e.org} · {e.meta}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow mb-4">WORKSHOPS &amp; CERTIFICATIONS</p>
          <h2 className="font-display text-3xl font-semibold text-white mb-10">Continued learning.</h2>
          <div className="space-y-5">
            {certifications.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex items-start justify-between gap-4 bg-surface2 border border-line rounded-xl px-5 py-4"
              >
                <div>
                  <h3 className="text-white text-sm font-medium">{c.title}</h3>
                  <p className="text-mist text-xs mt-1">{c.org}</p>
                </div>
                <span className="text-cyan font-mono text-xs shrink-0">{c.year}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <p className="text-xs font-mono text-cyan uppercase tracking-wider mb-2">Languages</p>
              <p className="text-mist text-sm">{languages.join(" · ")}</p>
            </div>
            <div>
              <p className="text-xs font-mono text-cyan uppercase tracking-wider mb-2">Interests</p>
              <p className="text-mist text-sm">{interests.join(" · ")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
