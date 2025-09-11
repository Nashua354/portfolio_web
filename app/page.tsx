"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Smartphone, Code2, Trophy, Sparkles, Star, Quote, CheckCircle2, Calendar, MessageCircle, ShieldCheck, Heart, Zap, Globe, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel } from "@/components/ui/carousel";
import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";

// Quick helper for section headings
const H2: React.FC<{ label: string; sub?: string }> = ({ label, sub }) => (
    <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">{label}</h2>
        {sub && <p className="mt-2 text-muted-foreground">{sub}</p>}
    </div>
);

// Testimonial card (plug your real quotes later)
const Testimonial: React.FC<{ quote: string; author: string; role?: string; company?: string }> = ({ quote, author, role, company }) => (
    <Card className="rounded-2xl min-w-[400px] max-w-[500px] bg-white/90 dark:bg-black/40 backdrop-blur-sm border-white/20 shadow-2xl hover:shadow-3xl hover:shadow-primary/20 hover:scale-105 hover:bg-white/95 dark:hover:bg-black/50 transition-all duration-500 group">
        <CardContent className="p-8 group-hover:translate-y-[-2px] transition-transform duration-300">
            <Quote className="w-8 h-8 text-primary opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
            <p className="mt-4 text-lg leading-relaxed text-foreground font-medium group-hover:text-foreground/90 transition-colors duration-300">{quote}</p>
            <div className="mt-6 flex items-center gap-3 group-hover:translate-x-1 transition-transform duration-300">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
                    {author.charAt(0)}
                </div>
                <div>
                    <p className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors duration-300">{author}</p>
                    <p className="text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors duration-300">{[role, company].filter(Boolean).join(" · ")}</p>
                </div>
            </div>
        </CardContent>
    </Card>
);

// Project card (replace with your real projects)
const Project: React.FC<{
    title: string;
    desc: string;
    tags: string[];
    cta?: string;
    href?: string;
    icon?: React.ComponentType<{ className?: string }>;
    gradient?: string;
}> = ({ title, desc, tags, cta = "Case Study", href = "#", icon: Icon = Smartphone, gradient = "from-muted to-background" }) => (
    <Card className="hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 rounded-2xl group hover:scale-105 min-w-[300px] bg-card/80 backdrop-blur-sm border-primary/20 hover:border-primary/40 hover:bg-card/90">
        <CardHeader className="overflow-hidden rounded-t-2xl">
            <div className={`aspect-[16/9] w-full rounded-xl bg-gradient-to-br ${gradient} grid place-items-center group-hover:scale-110 transition-all duration-500 shadow-lg group-hover:shadow-xl group-hover:shadow-primary/30`}>
                <Icon className="w-12 h-12 text-white drop-shadow-lg group-hover:scale-110 transition-transform duration-300" />
            </div>
            <CardTitle className="mt-4 group-hover:text-primary transition-colors duration-300 text-xl group-hover:translate-x-1">{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 group-hover:translate-y-[-2px] transition-transform duration-300">
            <p className="text-muted-foreground leading-relaxed group-hover:text-foreground/90 transition-colors duration-300">{desc}</p>
            <div className="flex flex-wrap gap-2">
                {tags.map((t) => (
                    <span key={t} className="px-3 py-1.5 rounded-full text-xs bg-primary/20 text-primary border border-primary/30 font-medium group-hover:bg-primary/30 group-hover:border-primary/50 transition-all duration-300 hover:scale-105">{t}</span>
                ))}
            </div>
            <Button asChild variant="secondary" className="mt-1 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-105 group-hover:shadow-lg transition-all duration-300 rounded-xl">
                <Link href={href}>
                    {cta} <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
            </Button>
        </CardContent>
    </Card>
);

export default function FreelancePortfolioLanding() {
    return (
        <div className="min-h-screen hero-gradient-light dark:hero-gradient-dark">
            {/* NAV */}
            <header className="sticky top-0 backdrop-blur supports-[backdrop-filter]:bg-background/70 z-50 border-b">
                <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl grid place-items-center brand-gradient text-white">
                            <Code2 className="w-5 h-5" />
                        </div>
                        <span className="font-semibold">Nitish Sahani</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
                        <Link href="/about" className="hover:text-foreground hover:text-primary transition-colors duration-300 hover:scale-105 relative group">
                            About
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                        <Link href="/projects" className="hover:text-foreground hover:text-primary transition-colors duration-300 hover:scale-105 relative group">
                            Projects
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                        <Link href="/experience" className="hover:text-foreground hover:text-primary transition-colors duration-300 hover:scale-105 relative group">
                            Experience
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                        <Link href="/contact" className="hover:text-foreground hover:text-primary transition-colors duration-300 hover:scale-105 relative group">
                            Contact
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    </nav>
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <Button asChild size="sm" className="rounded-xl hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
                            <a href="https://calendly.com/nitishsahani/app-dev-disc" target="_blank" rel="noopener noreferrer"><Calendar className="w-4 h-4 mr-2" />Book a call</a>
                        </Button>
                    </div>
                </div>
            </header>

            {/* HERO */}
            <section className="relative overflow-hidden light-gradient dark:dark-gradient">
                <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <div className="inline-flex items-center gap-2 text-sm px-3 py-1 rounded-full bg-primary/10">
                            <Sparkles className="w-4 h-4" /> 6+ yrs · Flutter · Firebase · AWS · Django
                        </div>
                        <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight">
                            Turning <span className="underline decoration-wavy decoration-primary/60">ideas into reality</span> with mobile apps.
                        </h1>
                        <p className="mt-4 text-lg text-muted-foreground max-w-xl">
                            I am a mobile application developer with over 6 years of experience developing 15+ cross-platform applications. Well versed with Flutter and backend tools like Firebase, AWS, Python, and Django.
                        </p>
                        <div className="mt-6 flex flex-col sm:flex-row gap-3">
                            <Button asChild size="lg" className="rounded-2xl hover:scale-105 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 group">
                                <a href="https://calendly.com/nitishsahani/app-dev-disc" target="_blank" rel="noopener noreferrer">
                                    Get a free 30‑min consult <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                                </a>
                            </Button>
                            <Button asChild size="lg" variant="secondary" className="rounded-2xl hover:scale-105 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 group">
                                <Link href="/projects">View case studies <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" /></Link>
                            </Button>
                        </div>
                        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> 15+ apps shipped</div>
                            <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Cross-platform expert</div>
                            <div className="flex items-center gap-2"><Trophy className="w-4 h-4" /> 6+ years experience</div>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
                        <Card className="rounded-3xl">
                            <CardContent className="p-6">
                                <div className="grid grid-cols-3 gap-4">
                                    {[
                                        { k: "Apps shipped", v: "15+" },
                                        { k: "Monthly users", v: "100k+" },
                                        { k: "Avg. rating", v: "4.6★" },
                                    ].map((m) => (
                                        <div key={m.k} className="p-4 rounded-2xl bg-muted text-center">
                                            <div className="text-2xl font-semibold">{m.v}</div>
                                            <div className="text-xs text-muted-foreground mt-1">{m.k}</div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent">
                                    <p className="text-sm">
                                        &ldquo;Nitish architected a dynamic operations app with 500+ flows. Rock‑solid delivery, zero drama.&rdquo;
                                    </p>
                                    <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                                        <Star className="w-4 h-4" /> CTO, Bike‑rental startup
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </section>

            {/* WORK */}
            <section id="work" className="w-full py-16 section-gradient-light dark:section-gradient-dark">
                <div className="max-w-6xl mx-auto px-4">
                    <H2 label="Selected Work" sub="Case studies that map to real business outcomes." />
                    <Carousel className="px-4" autoScroll={true} scrollSpeed={0.5} pauseOnHover={true}>
                        <Project
                            title="Bounce Operations App"
                            desc="Operations app for bike rental company with 1M+ installs and 15K+ bikes across India. Built with Flutter for 5 different business use cases with micro frontend architecture."
                            tags={["Flutter", "BLoC", "Micro Frontend", "Scalability", "Operations"]}
                            href="/work/bounce-ops-control"
                            icon={Database}
                            gradient="from-primary/20 to-primary/5"
                        />
                        <Project
                            title="Slashpay.app"
                            desc="Progressive Web App facilitating doctor-patient interaction with Q&A sessions, chats, video calls, and comprehensive medical record tracking."
                            tags={["Flutter", "PWA", "Healthcare", "Video Calls", "Medical Records"]}
                            href="/work/slashpay"
                            icon={MessageCircle}
                            gradient="from-blue-500/20 to-blue-500/5"
                        />
                        <Project
                            title="Fittshell Fitness App"
                            desc="Fitness social app with Instagram-like features including posts, comments, likes, chat support, workout tracking, and diet management."
                            tags={["Flutter", "Social", "Fitness", "Notifications", "MVP"]}
                            href="/work/fittshell"
                            icon={Heart}
                            gradient="from-green-500/20 to-green-500/5"
                        />
                        <Project
                            title="Zealth-ai Healthcare"
                            desc="PWA for doctor-patient interaction with patient history maintenance, medical record tracking, and seamless communication features."
                            tags={["Flutter", "PWA", "Healthcare", "Patient Records", "Communication"]}
                            href="/work/zealth-ai"
                            icon={Zap}
                            gradient="from-yellow-500/20 to-yellow-500/5"
                        />
                        <Project
                            title="Dating App (50K+ installs)"
                            desc="Dating application with 50,000+ installations featuring scalable architecture and chatting module using Scope Model State Management."
                            tags={["Flutter", "Dating", "Chat", "Scalability", "State Management"]}
                            href="/work/dating-app"
                            icon={Globe}
                            gradient="from-purple-500/20 to-purple-500/5"
                        />
                        <Project
                            title="Social Media App"
                            desc="Real-time social platform with stories, live streaming, AR filters, and content moderation."
                            tags={["Flutter", "WebRTC", "AR", "ML", "Moderation"]}
                            href="#"
                            icon={Smartphone}
                            gradient="from-pink-500/20 to-pink-500/5"
                        />
                    </Carousel>
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section id="testimonials" className="w-full py-16 purple-gradient">
                <div className="max-w-6xl mx-auto px-4">
                    <H2 label="Client Love" sub="Short, specific, numbers‑backed wins." />
                    <Carousel className="px-4" autoScroll={true} scrollSpeed={0.3} pauseOnHover={true}>
                        <Testimonial quote="Led our team to build three mobile applications, driving company ARR from $2M to $5M. Exceptional leadership and technical expertise." author="CTO" role="Senior Leadership" company="Attentive" />
                        <Testimonial quote="Successfully migrated our Android app to iOS with Flutter, maintaining design principles while ensuring seamless cross-platform functionality." author="iOS Team Lead" role="Mobile Development" company="Zestmoney" />
                        <Testimonial quote="Built scalable operations app for 1M+ users and 15K+ bikes across India. Micro frontend architecture handled 5 different business use cases flawlessly." author="Product Manager" role="Operations" company="Bounce" />
                        <Testimonial quote="Delivered comprehensive healthcare PWA with doctor-patient interaction, medical records, and video consultation features." author="Healthcare Director" role="Product" company="Zealth-ai" />
                        <Testimonial quote="Created fitness social app from scratch to MVP with Instagram-like features, workout tracking, and social engagement." author="Founder" role="Startup" company="Fittshell" />
                        <Testimonial quote="Developed dating app with 50K+ installs and scalable chat module. Excellent state management and performance optimization." author="Tech Lead" role="Development" company="Geekyants" />
                    </Carousel>
                </div>
            </section>

            {/* SERVICES */}
            <section id="services" className="w-full py-16 light-gradient dark:dark-gradient">
                <div className="max-w-6xl mx-auto px-4">
                    <H2 label="How I Can Help" sub="Pick a lane. Get a fixed price & timeline." />
                    <div className="grid md:grid-cols-3 gap-6">
                        {[{
                            title: "MVP in 21 Days",
                            bullets: ["Discovery → Scope freeze", "Click‑thru prototype", "Dev & QA", "Launch playbook"],
                            badge: "Fixed price"
                        }, {
                            title: "Chat Plug‑in",
                            bullets: ["1:1 & Groups", "Media + Replies", "Push notifications", "Doc & Handover"],
                            badge: "5‑day sprint"
                        }, {
                            title: "Scale & Rescue",
                            bullets: ["Perf + Crash fixes", "CI/CD + Analytics", "Security & costs", "Team coaching"],
                            badge: "Audit first"
                        }].map((s) => (
                            <Card key={s.title} className="rounded-2xl hover:shadow-xl hover:shadow-primary/10 hover:scale-105 hover:bg-card/90 transition-all duration-300 group">
                                <CardHeader className="group-hover:translate-y-[-2px] transition-transform duration-300">
                                    <CardTitle className="flex items-center justify-between group-hover:text-primary transition-colors duration-300">
                                        {s.title}
                                        <span className="text-xs px-2 py-1 rounded-full bg-primary/10 group-hover:bg-primary/20 group-hover:scale-105 transition-all duration-300">{s.badge}</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="pb-6 group-hover:translate-y-[-2px] transition-transform duration-300">
                                    <ul className="space-y-2 text-sm">
                                        {s.bullets.map((b) => (
                                            <li key={b} className="flex items-start gap-2 group-hover:translate-x-1 transition-transform duration-300"><CheckCircle2 className="w-4 h-4 mt-0.5 group-hover:text-primary transition-colors duration-300" />{b}</li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* ABOUT */}
            <section id="about" className="w-full py-16 section-gradient-light dark:section-gradient-dark">
                <div className="max-w-6xl mx-auto px-4">
                    <H2 label="About Me" sub="Engineer first. Product‑minded always." />
                    <div className="grid md:grid-cols-2 gap-8 items-start">
                        <div className="prose prose-neutral dark:prose-invert max-w-none">
                            <p>
                                I am a mobile application developer with over 6 years of experience developing 15+ cross-platform applications. I work as a full-time Flutter developer at Xpertech, building and enhancing client mobile apps for Android and iOS.
                            </p>
                            <p>
                                I design scalable features, implement complex UI components, and integrate backend APIs while ensuring smooth performance and reliability. I&apos;m well versed with Flutter, Firebase, AWS, Python, and Django.
                            </p>
                            <p>
                                I have led teams of four developers and driven company ARR from $2M to $5M through mobile application development. I specialize in clean architecture, state management, and delivering high-quality solutions.
                            </p>
                        </div>
                        <Card className="rounded-2xl hover:shadow-xl hover:shadow-primary/10 hover:scale-105 transition-all duration-300 group">
                            <CardContent className="p-6 group-hover:translate-y-[-2px] transition-transform duration-300">
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    {[
                                        { k: "Timezone", v: "IST (UTC+5:30)" },
                                        { k: "Experience", v: "6+ years" },
                                        { k: "Apps Shipped", v: "15+ applications" },
                                        { k: "Response", v: "<24h" },
                                    ].map((i) => (
                                        <div key={i.k} className="p-4 rounded-xl bg-muted hover:bg-primary/10 hover:scale-105 transition-all duration-300 group-hover:translate-y-[-1px]">
                                            <div className="text-muted-foreground group-hover:text-primary transition-colors duration-300">{i.k}</div>
                                            <div className="font-medium group-hover:text-foreground transition-colors duration-300">{i.v}</div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CONTACT / LEAD */}
            <section id="contact" className="max-w-6xl mx-auto px-4 py-16">
                <H2 label="Let's build it" sub="Book a call or drop your brief—reply within 24 hours." />
                <div className="grid md:grid-cols-2 gap-8">
                    <Card className="rounded-2xl">
                        <CardHeader>
                            <CardTitle>Share your brief</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {/* Replace the form action with your endpoint (Tally/Typedream/Formspark/etc.) */}
                            <form className="space-y-3">
                                <input className="w-full rounded-xl border bg-background px-3 py-2" placeholder="Name" />
                                <input className="w-full rounded-xl border bg-background px-3 py-2" placeholder="Work email" />
                                <input className="w-full rounded-xl border bg-background px-3 py-2" placeholder="Company (optional)" />
                                <textarea className="w-full rounded-xl border bg-background px-3 py-2 h-28" placeholder="What are you building? Goals, timeline, budget." />
                                <Button type="submit" className="rounded-xl w-full hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">Send brief</Button>
                                <p className="text-xs text-muted-foreground">By submitting you agree to be contacted about your project.</p>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="rounded-2xl">
                        <CardHeader>
                            <CardTitle>Book a 30‑min consult</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <Button asChild variant="secondary" className="w-full rounded-xl hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 group">
                                <a href="https://calendly.com/nitishsahani/app-dev-disc" target="_blank" rel="noopener noreferrer"><Calendar className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-300" />Book a Call</a>
                            </Button>
                            <Button asChild variant="outline" className="w-full rounded-xl hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 group">
                                <a href="https://wa.me/919958212050" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-300" />WhatsApp me</a>
                            </Button>
                            <p className="text-xs text-muted-foreground">Prefer email? nitishssahani@gmail.com</p>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="border-t">
                <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2"><Code2 className="w-4 h-4" /> Built with React & Tailwind</div>
                    <div className="flex items-center gap-3">
                        <span>© {new Date().getFullYear()} Nitish Sahani</span>
                        <span>•</span>
                        <a href="#" className="hover:text-foreground">Privacy</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}