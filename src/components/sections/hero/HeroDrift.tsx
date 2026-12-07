import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";

type HeroDriftProps = {
  title?: string;
  description?: string;
  tags?: string[];
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  logoSrc?: string;
  introDelay?: number;
  className?: string;
};

export default function HeroDrift({
  title = "Intelligent software for business.",
  description = "ZAIRADIX builds custom applications, AI systems, and automation that simplify operations across industries.",
  tags = ["Custom Applications", "AI Systems", "Workflow Automation"],
  primaryButton = { text: "Discuss Your Project", href: "#contact" },
  secondaryButton,
  logoSrc = "https://storage.googleapis.com/webild/users/user_3NAGvHoBA3wO0guK1t0kncVxfxi/uploaded-1796683728561-q0ifr9s6.png",
  introDelay = 0,
  className,
}: HeroDriftProps) {
  return (
    <section aria-label="Introduction" data-drift="hero" className={`relative min-h-[40rem] lg:min-h-svh flex flex-col justify-between overflow-x-clip ${className ?? ""}`}>
      <div className="mx-auto flex h-full w-[var(--container)] flex-col justify-between pb-7 pt-24 lg:pb-[1.625rem] lg:pt-[14svh]">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col items-start lg:col-span-7">
            {logoSrc && (
              <BlurReveal delay={introDelay} className="mb-5 inline-flex items-center gap-3 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] px-3.5 py-1.5 backdrop-blur-[14px]">
                <img
                  src={logoSrc}
                  alt="ZAIRADIX emblem logo"
                  className="size-4 object-contain"
                />
                <span className="font-mono text-[length:var(--text-label)] font-medium tracking-[0.15em] uppercase text-muted-foreground">
                  ZAIRADIX ECOSYSTEM
                </span>
              </BlurReveal>
            )}
            <BlurReveal as="h1" words={title} delay={introDelay + 0.1} className="max-w-[14ch] text-balance text-[length:var(--text-display)] font-sans tracking-tight" />
          </div>

          {logoSrc && (
            <BlurReveal delay={introDelay + 0.25} className="w-full lg:col-span-5 flex justify-center lg:justify-end">
              <div className="group relative w-full max-w-[320px] border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] transition-colors duration-300 hover:border-foreground/40">
                <div className="relative overflow-hidden border border-border/60 bg-[color-mix(in_srgb,var(--background)_95%,transparent)] p-5 text-center">
                  <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--primary)_12%,transparent)_0%,transparent_70%)]" />
                  <img
                    src={logoSrc}
                    alt="ZAIRADIX emblem logo"
                    className="relative mx-auto aspect-square w-full max-w-[180px] object-contain drop-shadow-[0_0_20px_rgba(56,189,248,0.15)] transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="relative mt-4 border-t border-border/80 pt-3">
                    <p className="font-mono text-[length:var(--text-label)] tracking-[0.2em] text-muted-foreground uppercase font-medium">
                      PEOPLE. PROCESSES. PROGRESS.
                    </p>
                  </div>
                </div>
              </div>
            </BlurReveal>
          )}
        </div>

        <div className="flex-1 min-h-[2rem]" />

        <div className="relative mt-8 lg:mt-0">
          <div aria-hidden="true" className="absolute -left-[50vw] -right-[50vw] top-0 h-px bg-border lg:bg-[linear-gradient(90deg,var(--border)_0_33%,transparent_33%_67%,var(--border)_67%)]" />
          <div className="flex flex-col gap-6 pt-6 lg:gap-8 lg:pt-7">
            {description && (
              <BlurReveal as="p" delay={introDelay + 0.35} className="max-w-[22.5rem] text-balance text-[length:var(--text-label)] uppercase leading-[1.35] tracking-[0.02em]">
                {description}
              </BlurReveal>
            )}
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              {tags.length > 0 && (
                <BlurReveal delay={introDelay + 0.45} className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[length:var(--text-label)] text-muted-foreground lg:text-[length:var(--text-small)]">
                  {tags.map((tag, i) => (
                    <div key={tag} className="flex items-center gap-4">
                      {i > 0 && <div aria-hidden="true" className="hidden size-1 rounded-full bg-current lg:block" />}
                      <p className="whitespace-nowrap uppercase">{tag}</p>
                    </div>
                  ))}
                </BlurReveal>
              )}
              <BlurReveal delay={introDelay + 0.55} className="flex w-full flex-col gap-1.5 lg:w-auto lg:flex-row">
                {secondaryButton && (
                  <a href={secondaryButton.href} className="btn-secondary">
                    <p className="btn-label">{secondaryButton.text}</p>
                  </a>
                )}
                <StarButton text={primaryButton.text} href={primaryButton.href} className="w-full lg:w-auto" />
              </BlurReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
