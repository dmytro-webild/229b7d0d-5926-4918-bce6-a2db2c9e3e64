import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";
import { Cpu, Sparkles, Workflow, CheckCircle2, ArrowUpRight, Shield, Activity } from "lucide-react";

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
  secondaryButton = { text: "View Capabilities", href: "#services" },
  logoSrc = "https://storage.googleapis.com/webild/users/user_3NAGvHoBA3wO0guK1t0kncVxfxi/uploaded-1796685982359-cvftf2x9.jpg",
  introDelay = 0,
  className,
}: HeroDriftProps) {
  return (
    <section
      aria-label="Introduction"
      data-drift="hero"
      className={`relative pt-24 pb-[var(--section-space)] flex flex-col justify-center items-center overflow-x-clip bg-transparent ${className ?? ""}`}
    >
      <div className="w-[var(--container)] mx-auto flex flex-col items-center text-center">
        {/* Top Status Pill */}
        {logoSrc && (
          <BlurReveal
            delay={introDelay}
            className="mb-6 inline-flex items-center gap-3 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] px-3.5 py-1.5 backdrop-blur-[14px]"
          >
            <img
              src={logoSrc}
              alt="ZAIRADIX emblem logo"
              className="h-5 w-auto object-contain max-w-[120px]"
            />
            <span className="inline-block size-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[length:var(--text-label)] font-medium tracking-[0.2em] uppercase text-primary">
              SYSTEMS OPERATIONAL · ZAIRADIX
            </span>
          </BlurReveal>
        )}

        {/* Hero Title */}
        <BlurReveal
          as="h1"
          words={title}
          delay={introDelay + 0.1}
          className="text-balance text-[length:var(--text-display)] max-w-[22ch]"
        />

        {/* Hero Description */}
        {description && (
          <BlurReveal
            as="p"
            delay={introDelay + 0.2}
            className="mt-6 max-w-[40rem] text-balance text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed"
          >
            {description}
          </BlurReveal>
        )}

        {/* Action Buttons */}
        <BlurReveal delay={introDelay + 0.3} className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <StarButton text={primaryButton.text} href={primaryButton.href} />
          {secondaryButton && (
            <a href={secondaryButton.href} className="btn-secondary">
              <span>{secondaryButton.text}</span>
              <ArrowUpRight className="size-4 text-primary" />
            </a>
          )}
        </BlurReveal>

        {/* Professional Organized Capability Matrix Grid */}
        <BlurReveal delay={introDelay + 0.4} className="mt-12 md:mt-16 w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-[1.375rem] backdrop-blur-[14px] lg:p-8">
            {/* Card 1 */}
            <div className="group relative flex flex-col justify-between border border-border bg-[color-mix(in_srgb,var(--card)_70%,transparent)] p-6 backdrop-blur-[12px] transition-all duration-300 hover:border-primary/60 hover:shadow-[0_0_35px_rgba(212,175,55,0.14)]">
              <div>
                <div className="flex items-center justify-between border-b border-border/80 pb-4 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-8 items-center justify-center border border-primary/30 bg-primary/10 text-primary">
                      <Cpu className="size-4" />
                    </div>
                    <span className="font-mono text-[length:var(--text-label)] font-medium tracking-[0.15em] uppercase text-primary">
                      CUSTOM SOFTWARE
                    </span>
                  </div>
                  <span className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                    <CheckCircle2 className="size-3 text-emerald-400" /> TAILORED
                  </span>
                </div>
                <h3 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight mb-2">
                  Enterprise Web & Mobile
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                  High-performance custom platforms architected specifically around your proprietary operational workflows.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between font-mono text-[length:var(--text-small)] text-muted-foreground uppercase">
                <span>Core Architecture</span>
                <span className="text-primary font-medium">100% Scalable</span>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative flex flex-col justify-between border border-border bg-[color-mix(in_srgb,var(--card)_70%,transparent)] p-6 backdrop-blur-[12px] transition-all duration-300 hover:border-primary/60 hover:shadow-[0_0_35px_rgba(212,175,55,0.14)]">
              <div>
                <div className="flex items-center justify-between border-b border-border/80 pb-4 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-8 items-center justify-center border border-primary/30 bg-primary/10 text-primary">
                      <Sparkles className="size-4" />
                    </div>
                    <span className="font-mono text-[length:var(--text-label)] font-medium tracking-[0.15em] uppercase text-primary">
                      AI REASONING
                    </span>
                  </div>
                  <span className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                    <Activity className="size-3 text-emerald-400" /> AUTONOMOUS
                  </span>
                </div>
                <h3 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight mb-2">
                  Autonomous AI Agents
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                  Intelligent virtual agents automating high-volume intake, complex document parsing, and operational reasoning.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between font-mono text-[length:var(--text-small)] text-muted-foreground uppercase">
                <span>Execution Speed</span>
                <span className="text-primary font-medium">Sub-Second</span>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative flex flex-col justify-between border border-border bg-[color-mix(in_srgb,var(--card)_70%,transparent)] p-6 backdrop-blur-[12px] transition-all duration-300 hover:border-primary/60 hover:shadow-[0_0_35px_rgba(212,175,55,0.14)]">
              <div>
                <div className="flex items-center justify-between border-b border-border/80 pb-4 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-8 items-center justify-center border border-primary/30 bg-primary/10 text-primary">
                      <Workflow className="size-4" />
                    </div>
                    <span className="font-mono text-[length:var(--text-label)] font-medium tracking-[0.15em] uppercase text-primary">
                      SYSTEM INTEGRATION
                    </span>
                  </div>
                  <span className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                    <Shield className="size-3 text-emerald-400" /> SECURE
                  </span>
                </div>
                <h3 className="text-[length:var(--text-h3)] font-medium text-foreground tracking-tight mb-2">
                  Workflow Automation
                </h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                  Unified API data pipelines connecting legacy databases, internal tools, and ERPs with zero manual entry.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between font-mono text-[length:var(--text-small)] text-muted-foreground uppercase">
                <span>Data Accuracy</span>
                <span className="text-primary font-medium">Zero Errors</span>
              </div>
            </div>
          </div>
        </BlurReveal>

        {/* Feature Tags / Key Metrics Bar */}
        {tags.length > 0 && (
          <BlurReveal
            delay={introDelay + 0.5}
            className="mt-8 flex flex-wrap justify-center items-center gap-x-8 gap-y-3 font-mono text-[length:var(--text-label)] text-muted-foreground uppercase tracking-[0.15em]"
          >
            {tags.map((tag, i) => (
              <div key={tag} className="flex items-center gap-3">
                {i > 0 && (
                  <div
                    aria-hidden="true"
                    className="size-1 rounded-full bg-primary/60"
                  />
                )}
                <span>{tag}</span>
              </div>
            ))}
          </BlurReveal>
        )}
      </div>
    </section>
  );
}

