import { motion } from "framer-motion";
import { Headphones, Users2, Heart } from "lucide-react";
import { mockups } from "./mockups";
import { PhoneMockup } from "./PhoneMockup";

const features = [
  {
    icon: Headphones,
    iconBg: "bg-[hsl(265_70%_55%/0.18)] text-[hsl(265_85%_75%)]",
    title: "Stream",
    desc: "Millions of songs, albums and playlists. New music discovered daily.",
    src: mockups.stream,
  },
  {
    icon: Users2,
    iconBg: "bg-[hsl(20_100%_55%/0.18)] text-primary",
    title: "Join Camps",
    desc: "Join your favorite artists' camps and connect with real fans.",
    src: mockups.camps,
  },
  {
    icon: Heart,
    iconBg: "bg-[hsl(330_80%_60%/0.18)] text-[hsl(330_90%_75%)]",
    title: "Support",
    desc: "Support artists directly and earn points, badges and recognition.",
    src: mockups.support,
  },
];

export const WhatIsFantaC = () => {
  return (
    <section id="features" className="relative py-16 md:py-32">
      <div className="container mx-auto">
        <div className="text-center mb-14">
          <div className="text-xs tracking-[0.25em] text-primary font-medium mb-4">
            WHAT IS FANTAC
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-5">
            Music is just the <span className="text-gradient-orange">beginning</span>.
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Fans don't just listen anymore — they belong, connect, and support.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-surface-1 p-7 hover:border-primary/40 transition-colors"
            >
              <div className="absolute -top-20 -right-20 h-60 w-60 bg-radial-orange opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
              <div className="relative">
                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center mb-6 ${f.iconBg}`}>
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl font-semibold mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-[18rem]">
                  {f.desc}
                </p>
                <div className="relative h-56 -mb-4 -mr-4 flex items-end justify-end">
                  <div className="w-40">
                    <PhoneMockup src={f.src} alt={`${f.title} preview`} float="alt" rotate={4} glow />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
