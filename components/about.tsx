import { Sparkles, Github, ExternalLink } from "lucide-react";

const links = [
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: ExternalLink, label: "LinkedIn", href: "https://linkedin.com" },
];

const facts = [
  { label: "Tools", value: "n8n, Gemini AI, Gmail API" },
  { label: "Focus", value: "AI workflow automation" },
  { label: "Stack", value: "No-code + AI APIs" },
  { label: "Status", value: "Open to work" },
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 grid-pattern opacity-12" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">

          {/* Left — terminal card */}
          <div className="glass-card rounded-2xl border border-border/40 card-shadow overflow-hidden">
            {/* Terminal top bar */}
            <div className="flex items-center gap-2 px-5 py-3.5 border-b border-border/40 bg-secondary/30">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
              <span className="ml-3 text-xs font-mono text-muted-foreground">about.json</span>
            </div>

            {/* Terminal content */}
            <div className="p-6 font-mono text-sm leading-relaxed">
              <p className="text-muted-foreground/60">{"{"}</p>
              <div className="pl-5 space-y-1.5">
                <p>
                  <span className="text-primary/80">&quot;name&quot;</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-foreground/90">&quot;Tapabrata Maity&quot;</span>
                  <span className="text-muted-foreground">,</span>
                </p>
                <p>
                  <span className="text-primary/80">&quot;role&quot;</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-foreground/90">&quot;AI Automation Engineer&quot;</span>
                  <span className="text-muted-foreground">,</span>
                </p>
                <p>
                  <span className="text-primary/80">&quot;focus&quot;</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-foreground/90">&quot;n8n + Gemini AI workflows&quot;</span>
                  <span className="text-muted-foreground">,</span>
                </p>
                <p>
                  <span className="text-primary/80">&quot;tools&quot;</span>
                  <span className="text-muted-foreground">: [</span>
                </p>
                <div className="pl-5 space-y-1">
                  {["n8n", "Gemini AI", "Gmail API", "Google Sheets API", "AI Agents"].map((t, i, arr) => (
                    <p key={t}>
                      <span className="text-foreground/80">&quot;{t}&quot;</span>
                      {i < arr.length - 1 && <span className="text-muted-foreground">,</span>}
                    </p>
                  ))}
                </div>
                <p><span className="text-muted-foreground">],</span></p>
                <p>
                  <span className="text-primary/80">&quot;available&quot;</span>
                  <span className="text-muted-foreground">: </span>
                  <span className="text-primary">true</span>
                </p>
              </div>
              <p className="text-muted-foreground/60">{"}"}</p>
              <p className="mt-4 text-primary/60 animate-pulse">_</p>
            </div>
          </div>

          {/* Right — text content */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 glow-border">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-sm font-medium text-muted-foreground">About Me</span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance mb-6">
              I build workflows that{" "}
              <span className="text-primary">actually work</span>
            </h2>

            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm mb-8">
              <p>
                I&apos;m a fresher AI automation engineer who enjoys building
                practical automation workflows. I use n8n to connect services
                like Gmail and Google Sheets, and plug in Gemini AI to handle
                the smart parts — reading, writing, and deciding.
              </p>
              <p>
                Most of my projects start from a real problem: too many emails
                to read, resumes that take hours to sort through. I build
                n8n workflows to fix those problems with AI.
              </p>
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {facts.map(({ label, value }) => (
                <div key={label} className="rounded-xl bg-secondary/30 border border-border/40 px-4 py-3">
                  <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
                  <p className="text-sm font-medium text-foreground">{value}</p>
                </div>
              ))}
            </div>

            {/* Links */}
            <div className="flex gap-3">
              {links.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg glass-card border border-border/40 px-4 py-2.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:text-primary hover:border-primary/35 hover:bg-primary/8"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
