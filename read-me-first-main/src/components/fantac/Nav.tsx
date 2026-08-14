import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = ["Features", "Camps", "For Artists", "Blog", "About Us", "Roadmap"];

export const Nav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-border/60"
          : "bg-transparent"
      )}
    >
      <nav className="container mx-auto flex items-center justify-between py-4">
        <a href="#" className="flex items-center gap-2 group">
          <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-orange shadow-[0_0_20px_hsl(var(--primary)/0.6)]">
            <span className="font-display text-sm font-bold text-primary-foreground">F</span>
          </span>
          <span className="font-display text-xl font-bold tracking-tight">
            Fanta<span className="text-gradient-orange">C</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase().replace(/\s+/g, "-")}`} className="nav-link">
                {l}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block w-[120px]" aria-hidden />
      </nav>
    </header>
  );
};
