import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PhoneMockupProps {
  src: string;
  alt: string;
  className?: string;
  glow?: boolean;
  float?: "none" | "slow" | "alt" | "default";
  rotate?: number;
}

export const PhoneMockup = ({
  src,
  alt,
  className,
  glow = true,
  float = "default",
  rotate = 0,
}: PhoneMockupProps) => {
  const floatClass =
    float === "slow"
      ? "animate-float-slow"
      : float === "alt"
      ? "animate-float-alt"
      : float === "default"
      ? "animate-float"
      : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{ rotate: `${rotate}deg` }}
      className={cn("relative inline-block", floatClass, className)}
    >
      {glow && (
        <div className="absolute -inset-6 bg-radial-orange opacity-70 blur-2xl pointer-events-none" />
      )}
      <div
        className={cn(
          "relative rounded-[2.2rem] overflow-hidden border border-border/80 bg-surface-2",
          glow && "shadow-phone"
        )}
      >
        {/* Notch */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10 h-5 w-24 rounded-full bg-black/90" />
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="block w-full h-full object-cover select-none"
          draggable={false}
        />
      </div>
    </motion.div>
  );
};
