import { motion } from "framer-motion";
import { skills } from "../data/profile";

export default function Skills() {
  return (
    <section id="skills" className="bg-surface py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-6">
        <p className="eyebrow mb-4">TECHNICAL SKILLS</p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-14">
          The stack behind the analysis.
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((group, i) => (
            <motion.div
              key={group.group}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-surface2 border border-line rounded-2xl p-6 hover:border-cyan/50 transition-colors"
            >
              <h3 className="font-display text-white font-semibold mb-4">{group.group}</h3>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-mist text-sm flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-cyan" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
