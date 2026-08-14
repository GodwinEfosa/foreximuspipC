import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { mockups } from "./mockups";

const bullets = [
  { title: "Direct fan support", desc: "Earn from the people who actually care about your music." },
  { title: "Audience insights",  desc: "Understand who your fans are, where they listen, and what moves them." },
  { title: "Community building", desc: "Run a real camp — events, drops, exclusive content, real conversations." },
];

export const ForArtists = () => {
  return (
    <section id="for-artists" className="relative py-16 md:py-32">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT — dashboard + portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-6 bg-radial-orange opacity-50 blur-3xl pointer-events-none" />
            <div className="relative grid grid-cols-5 gap-2 sm:gap-3">
              <div className="col-span-3 rounded-2xl overflow-hidden border border-border shadow-elevated bg-surface-2">
                <img
                  src={mockups.artistDashboard}
                  alt="Artist dashboard with audience analytics"
                  className="w-full h-56 sm:h-72 md:h-80 object-cover"
                />
              </div>
              <div className="col-span-2 rounded-2xl overflow-hidden border border-border shadow-elevated bg-surface-2">
                <img
                  src={mockups.artistPortrait}
                  alt="Artist portrait"
                  className="w-full h-56 sm:h-72 md:h-80 object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* corner brackets */}
            <span className="corner-bracket -top-2 -left-2 border-t-2 border-l-2 rounded-tl-md" />
            <span className="corner-bracket -bottom-2 -right-2 border-b-2 border-r-2 rounded-br-md" />

            <div className="text-xs tracking-[0.25em] text-primary font-medium mb-4">
              FOR ARTISTS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-5">
              Built for artists to <span className="text-gradient-orange">earn more</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-lg">
              FantaC turns passive listeners into active supporters — and gives you the tools to grow a real, durable audience.
            </p>

            <ul className="space-y-4">
              {bullets.map((b) => (
                <li key={b.title} className="flex gap-4 items-start">
                  <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-orange shadow-[0_0_18px_hsl(var(--primary)/0.5)]">
                    <Check className="h-4 w-4 text-primary-foreground" strokeWidth={3} />
                  </span>
                  <div>
                    <div className="font-display text-lg font-semibold">{b.title}</div>
                    <div className="text-sm text-muted-foreground">{b.desc}</div>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
