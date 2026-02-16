import { Twitter, Facebook, Linkedin, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-hero flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">C</span>
              </div>
              <span className="text-xl font-bold text-foreground">Constituency Pulse</span>
            </Link>
            <p className="text-muted-foreground text-sm mb-6">
              AI-powered civic engagement platform connecting citizens with leaders 
              for data-driven governance.
            </p>
            <div className="flex gap-3">
              {[Twitter, Facebook, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-colors text-foreground"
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
              <h4 className="font-bold mb-4 text-foreground">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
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
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
            <a href="mailto:info@constituencypulse.gov" className="flex items-center gap-2 hover:text-foreground transition-colors">
              <Mail className="w-4 h-4" />
              info@constituencypulse.gov
            </a>
            <a href="tel:+254700000000" className="flex items-center gap-2 hover:text-foreground transition-colors">
              <Phone className="w-4 h-4" />
              +254 790650233
            </a>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 Constituency Pulse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}




