import { Twitter, Instagram, Youtube, Music2 } from "lucide-react";

const cols = [
  { title: "Product", links: ["Features", "Camps", "Camperboard", "Support"] },
  { title: "Company", links: ["About Us", "Blog", "Careers", "Contact"] },
  { title: "Resources", links: ["Help Center", "Community", "Privacy Policy", "Terms of Service"] },
];

export const Footer = () => {
  return (
    <footer className="relative border-t border-border bg-surface-1/60 pt-16 pb-10">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-orange">
                <span className="font-display text-sm font-bold text-primary-foreground">F</span>
              </span>
              <span className="font-display text-xl font-bold">
                Fanta<span className="text-gradient-orange">C</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              The home of music and fans. Stream, join camps, support artists — be part of the movement.
            </p>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-6">
            {cols.map((c) => (
              <div key={c.title}>
                <div className="font-display text-sm font-semibold mb-4">{c.title}</div>
                <ul className="space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <div className="font-display text-sm font-semibold mb-2">Stay in the loop</div>
            <p className="text-xs text-muted-foreground mb-3">
              The latest updates, music and events.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2 p-1 rounded-full bg-surface-2 border border-border"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="flex-1 bg-transparent outline-none text-sm px-3 placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                className="h-9 px-4 rounded-full text-sm font-medium bg-gradient-orange text-primary-foreground hover:brightness-110 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} FantaC. All rights reserved.
          </div>
          <div className="flex items-center gap-3">
            {[Twitter, Instagram, Youtube, Music2].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-border text-muted-foreground hover:text-primary hover:border-primary/60 transition-colors"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
