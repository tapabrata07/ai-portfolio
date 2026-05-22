import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";

const tools = ["n8n", "Gemini AI", "Gmail API", "Google Sheets API", "AI Agents"];

export function Hero() {
  return (
    <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-black" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,197,94,0.16),transparent_36%)]" />

      <div className="absolute inset-0 grid-pattern opacity-[0.035]" />

      {/* Main Glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 h-[420px] w-[820px] bg-green-500/10 blur-[130px] rounded-full pointer-events-none" />

      {/* Premium Lines + Particles */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute left-0 top-1/2 h-px w-full bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />

        <div className="absolute left-[15%] top-[32%] h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_20px_rgba(34,197,94,0.9)]" />

        <div className="absolute right-[18%] top-[22%] h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_20px_rgba(34,197,94,0.9)]" />

        <div className="absolute right-[25%] bottom-[28%] h-1.5 w-1.5 rounded-full bg-green-400 shadow-[0_0_20px_rgba(34,197,94,0.9)]" />

        <div className="absolute left-[28%] bottom-[30%] h-1 w-1 rounded-full bg-green-400 shadow-[0_0_16px_rgba(34,197,94,0.8)]" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,rgba(34,197,94,0.06))]" />
      </div>

      {/* Curved Glow Lines */}
      <div className="absolute bottom-24 left-[-10%] h-[300px] w-[700px] rounded-full border border-green-500/10 blur-sm" />

      <div className="absolute bottom-24 right-[-10%] h-[300px] w-[700px] rounded-full border border-green-500/10 blur-sm" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-500/15 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />

            <span className="text-sm font-medium text-zinc-300 tracking-wide">
              Open to freelance &amp; collaboration
            </span>
          </div>

          {/* Heading */}
          <h1 className="mb-4 text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl leading-[1.05]">
            <span className="bg-gradient-to-r from-white via-white to-green-400 bg-clip-text text-transparent">
              Tapabrata Maity
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mb-5 text-xl font-bold text-green-400 sm:text-2xl tracking-wide">
            AI Automation Engineer
          </p>

          {/* Description */}
          <p className="mx-auto mb-7 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Building AI-powered workflows using n8n, Gemini AI, Gmail API, and AI agents.
          </p>

          {/* Tech Pills */}
          <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
            {tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-green-500/10 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md transition-all duration-300 hover:border-green-500/30 hover:bg-green-500/5"
              >
                {tool}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#projects"
              className="group flex items-center gap-2 rounded-xl bg-green-500 px-7 py-3 text-sm font-bold text-black transition-all duration-300 hover:bg-green-400 hover:shadow-[0_0_24px_rgba(34,197,94,0.35)]"
            >
              View Projects

              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="https://github.com/tapabrata07"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-green-500/15 bg-white/[0.03] px-7 py-3 text-sm font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-green-500/40 hover:text-green-400"
            >
              <Github className="h-4 w-4" />

              GitHub
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-background via-background/80 to-transparent" />
    </section>
  );
}