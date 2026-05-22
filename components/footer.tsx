import Link from "next/link";
import { Github, Twitter, Linkedin } from "lucide-react";

const socialLinks = [
  { name: "GitHub", href: "#", icon: Github },
  { name: "Twitter", href: "#", icon: Twitter },
  { name: "LinkedIn", href: "#", icon: Linkedin },
];

const footerLinks = [
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-between">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 border border-primary/25 transition-all duration-300 group-hover:border-primary/40">
              <span className="font-mono text-sm font-bold text-primary">T</span>
            </div>
            <span className="text-base font-semibold tracking-tight text-foreground">
              Tapabrata <span className="text-primary">AI</span>
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/60 border border-border/40 text-muted-foreground transition-all duration-200 hover:bg-primary/15 hover:text-primary hover:border-primary/35"
              >
                <span className="sr-only">{social.name}</span>
                <social.icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-border/30 pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Tapabrata AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
