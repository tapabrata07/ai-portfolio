"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Github } from "lucide-react";

const navItems = [
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-4">
      <div className="mx-auto max-w-6xl rounded-2xl border border-green-500/10 bg-black/55 px-5 backdrop-blur-xl shadow-[0_0_40px_rgba(34,197,94,0.06)]">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 transition-all duration-300 group-hover:bg-green-500/15 group-hover:border-green-500/35">
              <span className="font-mono text-sm font-bold text-green-400">
                T
              </span>
            </div>

            <span className="text-base font-bold tracking-tight text-white">
              Tapabrata <span className="text-green-400">AI</span>
            </span>
          </Link>

          <div className="hidden md:flex md:items-center md:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative text-sm font-medium text-zinc-300 transition-colors duration-300 hover:text-green-400"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="https://github.com/tapabrata07"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-green-500/15 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:border-green-500/40 hover:text-green-400 hover:shadow-[0_0_20px_rgba(34,197,94,0.12)]"
            >
              <Github className="h-4 w-4" />
              GitHub
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden rounded-lg p-2 text-zinc-300 hover:text-green-400 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Toggle menu</span>
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-green-500/10 py-4">
            <div className="space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/[0.03] hover:text-green-400"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              <Link
                href="https://github.com/tapabrata07"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center gap-2 rounded-xl border border-green-500/15 bg-white/[0.03] px-3 py-2.5 text-sm font-semibold text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Github className="h-4 w-4" />
                GitHub
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}