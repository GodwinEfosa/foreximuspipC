import { motion } from "framer-motion";
import { Users, Music2, Tent, Trophy } from "lucide-react";

const stats = [
  { icon: Users,   value: "1M+",   label: "Active Fans" },
  { icon: Music2,  value: "100M+", label: "Streams" },
  { icon: Tent,    value: "10K+",  label: "Music Camps" },
  { icon: Trophy,  value: "50K+",  label: "Top Campers" },
];

export const StatsBar = () => {
  return (
    <section className="relative py-10">
      <div className="container mx-auto">
        <div className="rounded-2xl border border-border bg-surface-1/60 backdrop-blur-sm overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-center justify-center gap-4 py-6 px-4"
              >
                <div className="h-11 w-11 shrink-0 rounded-xl bg-surface-3 border border-border flex items-center justify-center text-primary">
                  <s.icon className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="font-display text-2xl md:text-3xl font-bold leading-none">
                    {s.value}
                  </div>
                  <div className="text-xs md:text-sm text-muted-foreground mt-1">
                    {s.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
