import { Mail, FileSearch, Sparkles, Github, Play } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "AI WhatsApp Restaurant Chatbot",
    description:
      "AI-powered WhatsApp chatbot for restaurant automation that handles customer orders, menu queries, and automated responses using n8n and Gemini AI.",
    icon: Mail,
    workflowImage: "/WhatsappChatBotScreenshot.png",
    features: [
      "WhatsApp Cloud API Integration",
      "AI Customer Conversations",
      "Automated Order Handling",
      "Restaurant Workflow Automation",
    ],
    stats: [
      { label: "Platform", value: "WhatsApp" },
      { label: "AI Replies", value: "Enabled" },
    ],
    tech: [
      "n8n",
      "Gemini AI",
      "WhatsApp Cloud API",
      "AI Agent Workflow",
    ],
    githubUrl:
      "https://github.com/tapabrata07/WhatsApp-chat-bot",
    demoUrl:
      "https://youtu.be/c66ziVEwYmQ?si=n8UhaaAaDw8NiORz",
  },

  {
    id: 2,
    title: "AI Resume Screening System",
    description:
      "AI recruitment workflow that extracts resume data, scores candidates using Gemini AI, stores results in Google Sheets, and notifies recruiters.",
    icon: FileSearch,
    workflowImage:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Resumescreeningworkflow-YATjyMEzjSE9DKmp0pDa8BLvaZjOOL.png",
    features: [
      "Resume Data Extraction",
      "AI Candidate Scoring",
      "Google Sheets Storage",
      "Recruiter Notification",
    ],
    stats: [
      { label: "Workflow", value: "Automated" },
      { label: "AI Ranking", value: "Enabled" },
    ],
    tech: ["n8n", "Gemini AI", "Google Sheets API", "Gmail API"],
    githubUrl:
      "https://github.com/tapabrata07/ai-resume-screening-system-n8n",
    demoUrl: "https://youtu.be/2Rt283USGEc",
  },

  {
    id: 3,
    title: "AI Customer Support Email Bot",
    description:
      "AI workflow that reads Gmail messages, generates professional replies with Gemini AI, and sends automated responses through n8n.",
    icon: Mail,
    workflowImage:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-05-20%20at%201.29.19%E2%80%AFPM-0Waen0UprcNLPFlT12iQDdywWyAsmO.png",
    features: [
      "Gmail Trigger Automation",
      "AI Email Reply Generation",
      "Automated Response Workflow",
      "Business Email Handling",
    ],
    stats: [
      { label: "Workflow", value: "Automated" },
      { label: "AI Model", value: "Gemini" },
    ],
    tech: ["n8n", "Gemini AI", "Gmail API", "AI Agent Workflow"],
    githubUrl:
      "https://github.com/tapabrata07/ai-customer-support-email-bot",
    demoUrl: "https://youtu.be/0MqvwzDIAS0",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 grid-pattern opacity-[0.03]" />

      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[400px] w-[800px] bg-green-500/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-500/15 bg-white/[0.03] px-4 py-2 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-green-400" />

            <span className="text-sm font-medium text-zinc-300">
              Featured Projects
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Real AI Automation Projects
          </h2>

          <p className="mt-4 text-lg text-zinc-400">
            Practical workflows built with n8n, Gemini AI, and Google APIs.
          </p>
        </div>

        {/* Projects */}
        <div className="flex flex-col gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-3xl border border-green-500/10 bg-white/[0.03] p-8 backdrop-blur-xl transition-all duration-500 hover:border-green-500/25 hover:bg-white/[0.05] hover:shadow-[0_0_60px_rgba(34,197,94,0.08)]"
            >
              <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
                {/* LEFT CONTENT */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-green-500/15 bg-green-500/10">
                      <project.icon className="h-5 w-5 text-green-400" />
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-400 max-w-xl">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* FEATURES */}
                  <div className="mb-6">
                    <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      Key Features
                    </h4>

                    <div className="grid grid-cols-2 gap-2">
                      {project.features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-2 text-sm text-zinc-300"
                        >
                          <div className="h-1.5 w-1.5 rounded-full bg-green-400" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* STATS */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {project.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl border border-white/5 bg-black/30 p-4 text-center"
                      >
                        <div className="text-lg font-bold text-green-400">
                          {stat.value}
                        </div>

                        <div className="mt-1 text-xs text-zinc-500">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* TECH */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-green-500/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* IMAGE */}
                <div className="w-full lg:w-[360px] shrink-0 overflow-hidden rounded-2xl border border-green-500/10">
                  <div className="relative aspect-video overflow-hidden bg-black">
                    <Image
                      src={project.workflowImage}
                      alt={`${project.title} workflow`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />

                      <span className="text-xs font-medium text-white">
                        n8n Workflow
                      </span>
                    </div>
                  </div>
                </div>

                {/* BUTTONS */}
                <div className="flex flex-col gap-3 w-full lg:w-[170px] shrink-0">
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-green-500/15 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-green-500/40 hover:text-green-400"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </Link>

                  <Link
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-green-500 px-4 py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-green-400 hover:shadow-[0_0_24px_rgba(34,197,94,0.35)]"
                  >
                    <Play className="h-4 w-4" />
                    Demo Video
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}