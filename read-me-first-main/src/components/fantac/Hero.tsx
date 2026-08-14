import { motion } from "framer-motion";
import { PhoneMockup } from "./PhoneMockup";
import { EmberField } from "./EmberField";
import { EmailCapture } from "./EmailCapture";
import { mockups } from "./mockups";
import { Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative pt-28 md:pt-44 pb-16 md:pb-32 overflow-hidden">
      {/* Background mesh + glow */}
      <div className="absolute inset-0 bg-gradient-mesh animate-mesh pointer-events-none" />
      <div className="absolute -top-40 right-0 h-[600px] w-[600px] bg-radial-orange opacity-80 blur-3xl pointer-events-none" />
      <EmberField count={36} />

      <div className="container relative mx-auto grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2/60 backdrop-blur px-4 py-1.5 mb-6">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-xs font-medium text-muted-foreground">
              The new home of music & fans
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6">
            <span className="text-gradient-headline block">Music is evolving.</span>
            <span className="block">
              Fans are taking <span className="text-gradient-orange">control</span>.
            </span>
          </h1>

          <p className="text-base md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
            FantaC is a new music platform where fans connect, join camps, and support the artists they love — all in one place.
          </p>

          <EmailCapture size="lg" />

          <div className="mt-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex -space-x-2">
              {[mockups.heroA, mockups.heroB, mockups.support].map((src, i) => (
                <div
                  key={i}
                  className="h-7 w-7 rounded-full border-2 border-background bg-cover bg-center"
                  style={{ backgroundImage: `url(${src})` }}
                />
              ))}
            </div>
            Joined by 50,000+ fans this week
          </div>
        </motion.div>

        {/* RIGHT — phone stack */}
        <div className="relative h-[380px] sm:h-[520px] md:h-[620px] mt-4 lg:mt-0">
          <div className="absolute inset-0 bg-radial-orange opacity-60 blur-3xl" />
          <div className="absolute right-2 sm:right-4 top-6 sm:top-10 w-40 sm:w-56 md:w-64">
            <PhoneMockup src={mockups.heroB} alt="Music feed mockup" rotate={6} float="slow" />
          </div>
          <div className="absolute left-2 top-16 sm:top-24 w-40 sm:w-56 md:w-64">
            <PhoneMockup src={mockups.heroA} alt="FantaC home mockup" rotate={-5} float="default" />
          </div>
          <div className="absolute right-10 sm:right-16 bottom-0 w-36 sm:w-44 md:w-52 hidden sm:block">
            <PhoneMockup src={mockups.heroC} alt="Artist profile mockup" rotate={3} float="alt" />
          </div>
        </div>
      </div>
    </section>
  );
};
