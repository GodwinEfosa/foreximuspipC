import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface EmailCaptureProps {
  buttonLabel?: string;
  className?: string;
  size?: "default" | "lg";
}

export const EmailCapture = ({
  buttonLabel = "Join the waitlist",
  className,
  size = "default",
}: EmailCaptureProps) => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast({ title: "Hmm, that email doesn't look right", variant: "destructive" });
      return;
    }
    setSubmitted(true);
    toast({
      title: "You're on the list",
      description: "We'll let you know the moment FantaC opens its doors.",
    });
    setEmail("");
    setTimeout(() => setSubmitted(false), 3000);
  };

  const sizeClasses =
    size === "lg" ? "h-12 sm:h-14 text-sm sm:text-base px-4 sm:px-6" : "h-11 sm:h-12 text-sm px-4 sm:px-5";

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "flex w-full max-w-md gap-2 p-1.5 rounded-full bg-surface-2/80 border border-border backdrop-blur",
        className
      )}
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className={cn(
          "flex-1 bg-transparent outline-none placeholder:text-muted-foreground text-foreground",
          sizeClasses
        )}
      />
      <button
        type="submit"
        className={cn(
          "group inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-orange text-primary-foreground font-medium animate-glow-pulse hover:brightness-110 transition-all whitespace-nowrap",
          sizeClasses
        )}
      >
        <span className="hidden sm:inline">{submitted ? "Welcome ✦" : buttonLabel}</span>
        <span className="sm:hidden">{submitted ? "✦" : "Join"}</span>
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </button>
    </form>
  );
};
