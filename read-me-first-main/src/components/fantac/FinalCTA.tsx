import { motion } from "framer-motion";
import { EmberField } from "./EmberField";
import { EmailCapture } from "./EmailCapture";
import { PhoneMockup } from "./PhoneMockup";
import { mockups } from "./mockups";

export const FinalCTA = () => {
  return (
    <section className="relative py-16 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh opacity-80 animate-mesh pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] bg-radial-orange opacity-60 blur-3xl pointer-events-none" />
      <EmberField count={28} />

      <div className="container relative mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.05] mb-5">
            Ready to experience music{" "}
            <span className="text-gradient-orange">differently?</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg">
            Join millions of fans and artists on FantaC. Be part of the movement.
          </p>
          <EmailCapture size="lg" buttonLabel="Join the Waitlist" />
        </motion.div>

        <div className="relative h-[360px] sm:h-[440px] md:h-[500px]">
          <div className="absolute right-4 sm:right-12 top-2 sm:top-4 w-32 sm:w-44 md:w-52">
            <PhoneMockup src={mockups.finalA} alt="FantaC mockup" rotate={6} float="slow" />
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 top-10 sm:top-12 w-36 sm:w-48 md:w-56 z-10">
            <PhoneMockup src={mockups.finalB} alt="FantaC mockup" rotate={0} float="default" />
          </div>
          <div className="absolute left-4 top-16 sm:top-20 w-32 sm:w-44 md:w-52">
            <PhoneMockup src={mockups.finalC} alt="FantaC mockup" rotate={-7} float="alt" />
          </div>
        </div>
      </div>
    </section>
  );
};
