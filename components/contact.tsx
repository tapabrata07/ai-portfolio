"use client";

import { useState } from "react";
import { Mail, MapPin, Clock, Sparkles, Github, Linkedin } from "lucide-react";

export function Contact() {
  const [formState, setFormState] = useState<"idle" | "loading" | "success">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setFormState("success");
    setTimeout(() => {
      setFormState("idle");
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-secondary/20">
      <div className="absolute inset-0 grid-pattern opacity-10" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full glass-card px-4 py-2 glow-border">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">Get in Touch</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Let&apos;s Work{" "}
            <span className="text-primary text-glow-sm">Together</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground text-pretty">
            Have an automation idea or want to collaborate? Drop me a message.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Contact info */}
          <div className="space-y-5">
            <div className="glass-card rounded-2xl p-7 card-shadow border border-border/40">
              <h3 className="text-base font-semibold text-foreground mb-5">Contact Information</h3>
              <div className="space-y-5">
                {[
                  { icon: Mail, label: "Email", value: "tapabratamaity5@gmail.com" },
                  { icon: MapPin, label: "Location", value: "Remote — Worldwide" },
                  { icon: Clock, label: "Response Time", value: "Within 24 hours" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 border border-primary/20">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">{label}</p>
                      <p className="text-sm font-medium text-foreground">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-7 card-shadow border border-border/40">
              <h3 className="text-base font-semibold text-foreground mb-4">What to Expect</h3>
              <ul className="space-y-3">
                {[
                  "Tell me what you want to automate",
                  "I'll share ideas or a simple plan",
                  "We build and test the workflow together",
                  "You get a working n8n automation",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="h-1 w-1 rounded-full bg-primary mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact form */}
          <div className="glass-card rounded-2xl p-7 card-shadow border border-border/40">
            
          </div>
        </div>
      </div>
    </section>
  );
}
