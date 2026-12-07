import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";
import LaptopScroll from "@/components/showcase/LaptopScroll";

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
  laptopImageSrc = "https://storage.googleapis.com/webild/users/user_3NAGvHoBA3wO0guK1t0kncVxfxi/uploaded-1796683209741-2c6k5sge.png",
  introDelay = 0,
  className,
}: HeroDriftProps) {
  return (
    <section aria-label="Introduction" data-drift="hero" className={`relative overflow-x-clip ${className ?? ""}`}>
      <LaptopScroll
        imageSrc={laptopImageSrc}
        imageAlt="ZAIRADIX Custom Application Platform"
      >
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {logoSrc && (
            <BlurReveal delay={introDelay} className="mb-4 inline-flex items-center gap-3 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] px-3.5 py-1.5 backdrop-blur-[14px]">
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
            className="text-balance text-[length:var(--text-display)] font-sans tracking-tight max-w-[18ch]"
          />

          {description && (
            <BlurReveal
              as="p"
              delay={introDelay + 0.25}
              className="mt-4 max-w-[34rem] text-balance text-[length:var(--text-label)] uppercase leading-[1.35] tracking-[0.02em] text-muted-foreground"
            >
              {description}
            </BlurReveal>
          )}

          <div className="mt-6 flex flex-col items-center gap-5 sm:flex-row">
            {tags.length > 0 && (
              <BlurReveal delay={introDelay + 0.35} className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 font-mono text-[length:var(--text-label)] text-muted-foreground">
                {tags.map((tag, i) => (
                  <div key={tag} className="flex items-center gap-3">
                    {i > 0 && <div aria-hidden="true" className="hidden size-1 rounded-full bg-primary sm:block" />}
                    <span className="whitespace-nowrap uppercase">{tag}</span>
                  </div>
                ))}
              </BlurReveal>
            )}

            <BlurReveal delay={introDelay + 0.45} className="flex items-center gap-2">
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary">
                  <p className="btn-label">{secondaryButton.text}</p>
                </a>
              )}
              <StarButton text={primaryButton.text} href={primaryButton.href} />
            </BlurReveal>
          </div>
        </div>
      </LaptopScroll>
    </section>
  );
}
