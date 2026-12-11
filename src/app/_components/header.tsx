import { buttonVariants } from "@/components/ui/button";
import { NAV_LINKS } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-4">
        <a href="#inicio" className="font-heading text-xl">
          {siteConfig.shortName}
        </a>
        <nav aria-label="Principal" className="hidden gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#agendar" className={cn(buttonVariants(), "h-10 px-5")}>
          Agendar
        </a>
      </div>
    </header>
  );
}
