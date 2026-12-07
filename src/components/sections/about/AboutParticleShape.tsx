import BlurReveal from "@/components/kit/BlurReveal";
import StarButton from "@/components/kit/StarButton";
import { ShieldCheck, Target, Lightbulb, Users, Lock, Sparkles, Cpu } from "lucide-react";

type AboutParticleShapeProps = {
  title?: string;
  description?: string;
  primaryButton?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description: "Be transparent about capabilities, limitations, commitments and delivery.",
  },
  {
    icon: Target,
    title: "Precision",
    description: "Build around actual business requirements.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Use modern technology when it provides a practical advantage.",
  },
  {
    icon: Users,
    title: "Partnership",
    description: "Focus on long-term client relationships.",
  },
  {
    icon: Lock,
    title: "Responsibility",
    description: "Treat business information and operational reliability seriously.",
  },
  {
    icon: Sparkles,
    title: "Simplicity",
    description: "Make sophisticated technology straightforward to use.",
  },
];

export default function AboutParticleShape({
  title = "Built to solve. Designed to last.",
  description = "An independent technology company focused on practical innovation and long-term client value.",
  primaryButton = { text: "Discuss Your Project", href: "#contact" },
  ariaLabel,
  className,
}: AboutParticleShapeProps) {
  return (
    <section
      data-drift="about"
      aria-label={ariaLabel ?? "About ZAIRADIX"}
      className={`relative py-[var(--section-space)] overflow-x-clip ${className ?? ""}`}
    >
      <div className="mx-auto w-[var(--container)] flex flex-col gap-16 lg:gap-24">
        {/* Top Hero / Header Section of About */}
        <div className="flex flex-col gap-6">
          <BlurReveal className="inline-flex items-center gap-2 border border-border bg-[color-mix(in_srgb,var(--background)_85%,transparent)] px-3 py-1 w-fit backdrop-blur-[14px]">
            <span className="font-mono text-[length:var(--text-label)] tracking-[0.2em] uppercase text-primary">
              ABOUT ZAIRADIX
            </span>
          </BlurReveal>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <BlurReveal
                as="h2"
                words={title}
                className="text-balance text-[length:var(--text-h1)] font-sans tracking-tight"
              />
              <BlurReveal
                as="p"
                delay={0.15}
                className="mt-4 max-w-[36rem] text-balance text-[length:var(--text-body-lg)] text-muted-foreground"
              >
                {description}
              </BlurReveal>
            </div>

            <BlurReveal delay={0.25} className="lg:col-span-4 lg:flex lg:justify-end">
              <StarButton text={primaryButton.text} href={primaryButton.href} />
            </BlurReveal>
          </div>
        </div>

        {/* Founding Principle & Engineering Excellence Showcase */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Engineering Excellence Card on Left */}
          <BlurReveal delay={0.1} className="lg:col-span-5 flex flex-col justify-between border border-border bg-[color-mix(in_srgb,var(--card)_80%,transparent)] p-6 lg:p-8 backdrop-blur-[16px]">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-primary font-mono text-[length:var(--text-label)] tracking-[0.15em] uppercase">
                <Cpu className="size-4" />
                <span>ENGINEERING EXCELLENCE</span>
              </div>
              <h3 className="text-[length:var(--text-h3)] font-sans tracking-tight text-foreground font-medium">
                Built for High Reliability & Scale
              </h3>
              <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                Our engineering process enforces strict type safety, modular architecture, and zero redundant code to guarantee long-term operational success.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 border-t border-border/60 pt-4 mt-6 font-mono text-[length:var(--text-small)]">
              <div className="flex flex-col gap-1">
                <span className="text-[11px] text-muted-foreground uppercase">Deliverables</span>
                <span className="text-primary font-medium">Full IP Ownership</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] text-muted-foreground uppercase">Integration</span>
                <span className="text-primary font-medium">Native APIs</span>
              </div>
            </div>
          </BlurReveal>

          {/* Founding Principle Card on Right */}
          <BlurReveal delay={0.2} className="lg:col-span-7 flex flex-col gap-6 border border-border bg-[color-mix(in_srgb,var(--card)_80%,transparent)] p-6 lg:p-10 backdrop-blur-[16px]">
            <div className="flex items-center gap-2 text-primary font-mono text-[length:var(--text-label)] tracking-[0.15em] uppercase">
              <span className="size-1.5 rounded-full bg-primary" />
              <span>OUR FOUNDING PRINCIPLE</span>
            </div>

            <h3 className="text-[length:var(--text-h2)] font-sans tracking-tight text-foreground">
              Technology should create meaningful value.
            </h3>

            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              Zairadix builds intelligent systems that help businesses operate more efficiently. We begin by understanding how an organization works, then engineer solutions that make daily work easier, clearer and more reliable.
            </p>

            <blockquote className="border-l-2 border-primary pl-4 py-1 italic font-sans text-[length:var(--text-body-lg)] text-foreground bg-[color-mix(in_srgb,var(--primary)_8%,transparent)] p-4">
              &ldquo;We build technology around your business, not your business around technology.&rdquo;
            </blockquote>

            <p className="font-mono text-[length:var(--text-small)] text-muted-foreground border-t border-border/60 pt-4">
              We consider suitable projects internationally, across industries where a tailored solution can provide practical value.
            </p>
          </BlurReveal>
        </div>

        {/* What Guides Our Work: 6 Core Principles */}
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <BlurReveal className="font-mono text-[length:var(--text-label)] tracking-[0.2em] uppercase text-primary">
              WHAT GUIDES OUR WORK
            </BlurReveal>
            <BlurReveal as="h3" words="Principles before promises." className="text-[length:var(--text-h2)] font-sans tracking-tight" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((item, index) => {
              const Icon = item.icon;
              return (
                <BlurReveal
                  key={item.title}
                  delay={0.08 * index}
                  className="group relative flex flex-col justify-between border border-border bg-[color-mix(in_srgb,var(--card)_70%,transparent)] p-6 backdrop-blur-[12px] transition-all duration-300 hover:border-primary/60 hover:shadow-[0_0_35px_rgba(212,175,55,0.14)]"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between border-b border-border/80 pb-4">
                      <span className="font-mono text-[length:var(--text-h3)] font-medium text-foreground">
                        {item.title}
                      </span>
                      <Icon className="size-5 text-primary transition-transform group-hover:scale-110" />
                    </div>
                    <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </BlurReveal>
              );
            })}
          </div>
        </div>

        {/* Founder Spotlight */}
        <BlurReveal delay={0.2} className="grid grid-cols-1 gap-8 lg:grid-cols-12 border border-border bg-[color-mix(in_srgb,var(--card)_85%,transparent)] p-6 lg:p-10 backdrop-blur-[16px]">
          <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border pb-6 lg:pb-0 lg:pr-8">
            <div>
              <span className="font-mono text-[length:var(--text-label)] tracking-[0.2em] uppercase text-primary block mb-2">
                FOUNDER
              </span>
              <h3 className="text-[length:var(--text-h2)] font-sans tracking-tight text-foreground">
                Zaid Aburadi
              </h3>
              <p className="font-mono text-[length:var(--text-small)] text-muted-foreground mt-1">
                Founder, Zairadix
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 flex items-center">
            <p className="text-[length:var(--text-body-lg)] text-muted-foreground leading-relaxed">
              Zaid Aburadi founded Zairadix with a vision to make intelligent technology practical and accessible for businesses. His focus is on developing tailored systems that address operational challenges and create measurable business value.
            </p>
          </div>
        </BlurReveal>
      </div>
    </section>
  );
}
