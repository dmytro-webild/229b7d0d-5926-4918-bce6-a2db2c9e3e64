import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="ZAIRADIX"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NAGvHoBA3wO0guK1t0kncVxfxi/uploaded-1796685982359-cvftf2x9.jpg"
          navItems={[
            {
              name: "Ecosystem",
              href: "#model"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Process",
              href: "#process"
            },
            {
              name: "About",
              href: "#stars"
            }
          ]}
          primaryButton={{
            text: "Discuss Your Project",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="ZAIRADIX"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NAGvHoBA3wO0guK1t0kncVxfxi/uploaded-1796685982359-cvftf2x9.jpg"
          note="Intelligent custom software, AI agents, and automation systems engineered around your business operations."
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Overview",
                  href: "#home"
                },
                {
                  text: "Capabilities & Systems",
                  href: "#model"
                },
                {
                  text: "Industry Solutions",
                  href: "#services"
                },
                {
                  text: "Development Process",
                  href: "#process"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About ZAIRADIX",
                  href: "#stars"
                },
                {
                  text: "Selected Work",
                  href: "#services"
                },
                {
                  text: "Discuss Project",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "zairadix.jo@gmail.com",
                  href: "mailto:zairadix.jo@gmail.com"
                },
                {
                  text: "Amman, Jordan",
                  href: "#contact"
                },
                {
                  text: "Start an Inquiry",
                  href: "#contact"
                }
              ]
            }
          ]}
          copyright="© 2026 ZAIRADIX. All rights reserved."
        />
      </footer>
    </div>
  );
}
