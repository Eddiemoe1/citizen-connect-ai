import { Twitter, Facebook, Linkedin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary-foreground flex items-center justify-center">
                <span className="text-foreground font-bold text-lg">C</span>
              </div>
              <span className="text-xl font-bold">Constituency Pulse</span>
            </a>
            <p className="text-primary-foreground/60 text-sm mb-6">
              AI-powered civic engagement platform connecting citizens with leaders 
              for data-driven governance.
            </p>
            <div className="flex gap-3">
              {[Twitter, Facebook, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: "Platform",
              links: ["Features", "For Citizens", "For Leaders", "Pricing"],
            },
            {
              title: "Resources",
              links: ["Documentation", "API", "Blog", "Case Studies"],
            },
            {
              title: "Company",
              links: ["About Us", "Careers", "Contact", "Privacy Policy"],
            },
          ].map((column) => (
            <div key={column.title}>
              <h4 className="font-bold mb-4">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact & Copyright */}
        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap items-center gap-6 text-sm text-primary-foreground/60">
            <a href="mailto:info@sauti.gov" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Mail className="w-4 h-4" />
              info@constituencypulse.gov
            </a>
            <a href="tel:+254700000000" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Phone className="w-4 h-4" />
              +254 700 000 000
            </a>
          </div>
          <p className="text-sm text-primary-foreground/40">
            © 2026 Constituency Pulse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
