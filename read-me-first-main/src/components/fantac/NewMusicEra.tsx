import { motion } from "framer-motion";
import { Rss, Tent, Trophy, Gift } from "lucide-react";
import { mockups } from "./mockups";
import { PhoneMockup } from "./PhoneMockup";

const items = [
  { icon: Rss,    title: "Social Feed",   desc: "Share moments, engage and discover what's trending in real time.", src: mockups.socialFeed },
  { icon: Tent,   title: "Camps",         desc: "Exclusive content, updates, events and conversations inside artist camps.", src: mockups.campsAlt },
  { icon: Trophy, title: "Camperboard",   desc: "Compete, climb the ranks and become a top community member.", src: mockups.camperboard },
  { icon: Gift,   title: "Support & Earn",desc: "Your support makes a real impact. Earn points and unlock exclusive perks.", src: mockups.supportEarn },
];

export const NewMusicEra = () => {
  return (
    <section id="camps" className="relative py-16 md:py-32 bg-surface-1/40 border-y border-border/60">
      <div className="absolute inset-0 bg-gradient-mesh opacity-40 pointer-events-none" />
      <div className="container relative mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold">
            Built for the <span className="text-gradient-orange">new music era</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Every tool fans and artists need to build communities that actually mean something.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="flex flex-col"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-10 w-10 rounded-xl bg-surface-3 border border-border flex items-center justify-center text-primary">
                  <it.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg md:text-xl font-semibold">{it.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed min-h-[3.5rem]">
                {it.desc}
              </p>
              <div className="mt-auto flex justify-center">
                <div className="w-44 md:w-48">
                  <PhoneMockup src={it.src} alt={`${it.title} mockup`} float={i % 2 === 0 ? "default" : "alt"} rotate={i % 2 === 0 ? -2 : 3} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
