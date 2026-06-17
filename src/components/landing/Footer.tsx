import { Linkedin } from "lucide-react";
import logo from "@/assets/mgh-logo.png";

const socialLinks = [
  { icon: Linkedin, href: "https://www.linkedin.com/company/majestic-global-holdings-llc", label: "LinkedIn" },
];

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-3 mb-3">
              <img src={logo} alt="Majestic Global Holdings" className="h-10 w-auto" />
              <span className="font-semibold text-foreground">
                Majestic Global Holdings
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Global Operations | Technology | Investment
            </p>
          </div>

          {/* Contact & Social */}
          <div className="flex flex-col items-center md:items-end gap-4">
            <a
              href="mailto:info@majesticgh.com"
              className="text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              info@majesticgh.com
            </a>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Majestic Global Holdings. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
