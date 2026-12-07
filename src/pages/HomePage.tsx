import HeroDrift from "@/components/sections/hero/HeroDrift";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import ProcessFillSteps from "@/components/sections/features/ProcessFillSteps";
import StatementStarPassage from "@/components/sections/statement/StatementStarPassage";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="signal"
      />

      <LoaderParticleCount
        brand="ZAIRADIX"
        label="Initializing ecosystem"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          logoSrc="https://storage.googleapis.com/webild/users/user_3NAGvHoBA3wO0guK1t0kncVxfxi/uploaded-1796684110632-f4bmh2gd.jpg"
          laptopImageSrc="https://storage.googleapis.com/webild/users/user_3NAGvHoBA3wO0guK1t0kncVxfxi/uploaded-1796683209741-2c6k5sge.png"
          title="Intelligent software for business."
          description="ZAIRADIX builds custom applications, AI systems, and automation that simplify operations across industries."
          tags={[
            "Custom Applications",
            "AI Systems",
            "Workflow Automation"
          ]}
          primaryButton={{
            text: "Discuss Your Project",
            href: "#contact"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="Built to solve. Designed to last."
          description="An independent technology company focused on practical innovation and long-term client value."
          primaryButton={{
            text: "Discuss Project",
            href: "#contact"
          }}
        />
      </div>

      <div id="process" data-webild-section="ProcessFillSteps" data-webild-section-id="ProcessFillSteps-1" data-section="process">
        <ProcessFillSteps
          tag="Our Approach"
          title="Clear steps to launch"
          items={[
            {
              title: "Discover",
              description: "We audit your operational bottlenecks, existing workflows, and data structures to map exact technical requirements."
            },
            {
              title: "Define",
              description: "We architect custom software models, AI workflows, and integration boundaries designed specifically around your goals."
            },
            {
              title: "Build",
              description: "We engineer secure applications and intelligent automation using clean code, continuous testing, and robust frameworks."
            },
            {
              title: "Launch & Improve",
              description: "We deploy to your live environment, monitor performance, and refine systems based on operational feedback."
            }
          ]}
        />
      </div>

      <div id="stars" data-webild-section="StatementStarPassage" data-webild-section-id="StatementStarPassage-1" data-section="stars">
        <StatementStarPassage
          label="Engineering focus"
          title="We turn complex manual workflows into simple automated software."
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Capabilities"
          title="Tailored software for complex operations"
          items={[
            {
              title: "Custom Applications",
              description: "Web and mobile software engineered precisely for your unique operational requirements and enterprise workflows.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NAGvHoBA3wO0guK1t0kncVxfxi/uploaded-1796683209741-2c6k5sge.png",
              imageAlt: "Custom Applications",
              href: "#contact",
              linkText: "Discuss project"
            },
            {
              title: "Autonomous AI Agents",
              description: "Intelligent virtual agents that handle intake, document extraction, and complex decision reasoning seamlessly.",
              imageSrc: "https://img.b2bpic.net/free-photo/empty-modern-storehouse-with-industrial-racks-shelves-used-shipping-goods-from-online_482257-136165.jpg",
              imageAlt: "empty modern warehouse with industrial racks",
              href: "#contact",
              linkText: "Discuss project"
            },
            {
              title: "Workflow Automation",
              description: "Integrated data pipelines connecting legacy systems, eliminating repetitive administration and manual errors.",
              imageSrc: "https://img.b2bpic.net/free-photo/african-american-investment-expert-works-home-analyzing-financial-statistics_482257-120570.jpg",
              imageAlt: "African american investment expert works at home analyzing financial statistics",
              href: "#contact",
              linkText: "Discuss project"
            },
            {
              title: "Operational Dashboards",
              description: "Real-time visibility into metrics, demand insights, container status, and cross-department performance.",
              imageSrc: "https://img.b2bpic.net/free-photo/back-view-young-business-man-talking-phone-sitting-his-office-diagrams-monitor_482257-34736.jpg",
              imageAlt: "Back view of young business man talking on the phone sitting in his office. Diagrams on monitor.",
              href: "#contact",
              linkText: "Discuss project"
            }
          ]}
          linkText="Discuss project"
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Start your project"
          namePlaceholder="Your name"
          emailPlaceholder="Work email"
          buttonText="Discuss project"
          successText="Thank you. We will contact you at zairadix.jo@gmail.com soon."
          errorText="Please enter a valid work email address."
          sendingText="Sending..."
          sendErrorText="Not sent, please try again"
        />
      </div>
    </>
  );
}
