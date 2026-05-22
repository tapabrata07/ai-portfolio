import { Bot, Workflow, Plug, Sparkles } from "lucide-react";

const skills = [
  {
    category: "AI Tools",
    icon: Bot,
    items: [
      { name: "Gemini AI", level: 90 },
      { name: "Prompt Engineering", level: 88 },
      { name: "AI Agent Design", level: 85 },
      { name: "LLM Integration", level: 82 },
    ],
  },
  {
    category: "Automation",
    icon: Workflow,
    items: [
      { name: "n8n Workflows", level: 92 },
      { name: "Email Automation", level: 90 },
      { name: "Workflow Logic & Routing", level: 85 },
      { name: "PDF Parsing", level: 80 },
    ],
  },
  {
    category: "APIs & Integrations",
    icon: Plug,
    items: [
      { name: "Gmail API", level: 88 },
      { name: "Google Sheets API", level: 87 },
      { name: "REST API Integration", level: 82 },
      { name: "Webhook Handling", level: 80 },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 bg-secondary/15">
      <div className="absolute inset-0 grid-pattern opacity-10" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass-card px-4 py-1.5 glow-border">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Technical Skills</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Tools &amp;{" "}
            <span className="text-primary text-glow-sm">Technologies</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground text-pretty">
            The tools I use to build AI automation workflows.
          </p>
        </div>

        {/* Skills grid — centered 3-col */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
          {skills.map((skill) => (
            <div
              key={skill.category}
              className="group glass-card rounded-2xl p-6 card-shadow glow-border-hover transition-all duration-300"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/12 border border-primary/20 transition-all duration-300 group-hover:bg-primary/18 group-hover:border-primary/35">
                  <skill.icon className="h-4 w-4 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-sm">{skill.category}</h3>
              </div>

              {/* Skill bars */}
              <div className="space-y-4">
                {skill.items.map((item) => (
                  <div key={item.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm text-muted-foreground">{item.name}</span>
                      <span className="text-xs font-mono text-primary/70">{item.level}%</span>
                    </div>
                    <div className="h-1 w-full rounded-full bg-secondary/60 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary/65 transition-all duration-500"
                        style={{ width: `${item.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
