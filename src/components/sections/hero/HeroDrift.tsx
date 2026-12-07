import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";
import InteractiveZSymbol from "@/components/sections/hero/InteractiveZSymbol";

type HeroDriftProps = {
  title?: string;
  description?: string;
  tags?: string[];
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  logoSrc?: string;
  laptopImageSrc?: string;
  introDelay?: number;
  className?: string;
};

export default function HeroDrift({
  title = "Intelligent software for business.",
  description = "ZAIRADIX builds custom applications, AI systems, and automation that simplify operations across industries.",
  tags = ["Custom Applications", "AI Systems", "Workflow Automation"],
  primaryButton = { text: "Discuss Your Project", href: "#contact" },
  secondaryButton,
  logoSrc = "https://storage.googleapis.com/webild/users/user_3NAGvHoBA3wO0guK1t0kncVxfxi/uploaded-1796684110632-f4bmh2gd.jpg",
  introDelay = 0,
  className,
}: HeroDriftProps) {
  return (
    <section
      aria-label="Introduction"
      data-drift="hero"
      className={`relative py-[var(--section-space)] flex flex-col justify-center items-center overflow-x-clip ${className ?? ""}`}
    >
      <div className="w-[var(--container)] mx-auto flex flex-col items-center text-center">
        {logoSrc && (
          <BlurReveal
            delay={introDelay}
            className="mb-4 inline-flex items-center gap-3 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] px-3.5 py-1.5 backdrop-blur-[14px]"
          >
            <img
              src={logoSrc}
              alt="ZAIRADIX emblem logo"
              className="size-4 object-contain"
            />
            <span className="font-mono text-[length:var(--text-label)] font-medium tracking-[0.15em] uppercase text-primary">
              ZAIRADIX ECOSYSTEM
            </span>
          </BlurReveal>
        )}

        <BlurReveal
          as="h1"
          words={title}
          delay={introDelay + 0.1}
          className="text-balance text-[length:var(--text-display)] font-sans tracking-tight max-w-[20ch]"
        />

        {description && (
          <BlurReveal
            as="p"
            delay={introDelay + 0.2}
            className="mt-4 max-w-[36rem] text-balance text-[length:var(--text-label)] uppercase leading-[1.35] tracking-[0.02em] text-muted-foreground"
          >
            {description}
          </BlurReveal>
        )}

        {/* Central Interactive 3D Z Emblem */}
        <BlurReveal delay={introDelay + 0.3} className="my-8 md:my-10 flex justify-center w-full">
          <InteractiveZSymbol className="max-w-[380px] w-full" />
        </BlurReveal>

        <div className="flex flex-col items-center gap-6 sm:flex-row">
          {tags.length > 0 && (
            <BlurReveal
              delay={introDelay + 0.4}
              className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 font-mono text-[length:var(--text-label)] text-muted-foreground"
            >
              {tags.map((tag, i) => (
                <div key={tag} className="flex items-center gap-3">
                  {i > 0 && (
                    <div
                      aria-hidden="true"
                      className="hidden size-1 rounded-full bg-primary sm:block"
                    />
                  )}
                  <span className="whitespace-nowrap uppercase">{tag}</span>
                </div>
              ))}
            </BlurReveal>
          )}

          <BlurReveal delay={introDelay + 0.45} className="flex items-center gap-3">
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary">
                <p className="btn-label">{secondaryButton.text}</p>
              </a>
            )}
            <StarButton text={primaryButton.text} href={primaryButton.href} />
          </BlurReveal>
        </div>
      </div>
    </section>
  );
}
