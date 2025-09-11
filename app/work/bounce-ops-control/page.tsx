"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, Smartphone, Users, Zap, Shield, Database, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";

export default function BounceOpsControlCaseStudy() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
            {/* Header */}
            <header className="sticky top-0 backdrop-blur supports-[backdrop-filter]:bg-background/70 z-50 border-b bg-background/80">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/">
                        <Button variant="ghost" size="sm" className="gap-2">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Portfolio
                        </Button>
                    </Link>
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-primary/60 text-white flex items-center justify-center">
                            <Smartphone className="w-5 h-5" />
                        </div>
                        <span className="font-semibold">Bounce Ops Control</span>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative overflow-hidden py-16 md:py-24">
                <div className="max-w-6xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <div className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full bg-primary/10 mb-6">
                            <Zap className="w-4 h-4" />
                            Enterprise Operations Platform
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                            Bounce Ops Control
                        </h1>
                        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                            A dynamic operations management platform powering 500+ workflows with server-driven UI,
                            offline synchronization, and role-based access control for enterprise operations.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Button size="lg" className="rounded-xl">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                View Live App
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-xl">
                                <Github className="w-4 h-4 mr-2" />
                                View Code
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { icon: Database, label: "Workflows", value: "500+" },
                            { icon: Users, label: "Active Users", value: "10k+" },
                            { icon: Zap, label: "Uptime", value: "99.9%" },
                            { icon: Shield, label: "Security", value: "Enterprise" },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <Card className="text-center p-6 bg-gradient-to-br from-card to-primary/5 border-primary/20">
                                    <CardContent className="p-0">
                                        <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary" />
                                        <div className="text-3xl font-bold text-primary">{stat.value}</div>
                                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Challenge & Solution */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl font-bold mb-6">The Challenge</h2>
                            <div className="space-y-4 text-muted-foreground">
                                <p>
                                    Bounce needed a scalable operations platform that could handle complex workflows
                                    across multiple teams and locations. The existing system was rigid and couldn&apos;t
                                    adapt to changing business requirements.
                                </p>
                                <ul className="space-y-2">
                                    <li className="flex items-start gap-2">
                                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        <span>500+ different operational workflows to manage</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        <span>Need for offline functionality in remote locations</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        <span>Role-based access control for different user types</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        <span>Real-time updates and synchronization</span>
                                    </li>
                                </ul>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <h2 className="text-3xl font-bold mb-6">The Solution</h2>
                            <div className="space-y-4 text-muted-foreground">
                                <p>
                                    I architected a server-driven UI system that allows dynamic workflow creation
                                    and management without app updates. The solution includes offline-first architecture
                                    with intelligent sync capabilities.
                                </p>
                                <ul className="space-y-2">
                                    <li className="flex items-start gap-2">
                                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        <span>Server-driven UI for dynamic workflow management</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        <span>Offline-first architecture with conflict resolution</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        <span>Role-based access control with granular permissions</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                        <span>Real-time WebSocket updates and notifications</span>
                                    </li>
                                </ul>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="py-16 bg-gradient-to-r from-primary/5 to-transparent">
                <div className="max-w-6xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4">Technology Stack</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Built with modern technologies for scalability, performance, and maintainability.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { name: "Flutter", description: "Cross-platform mobile development" },
                            { name: "BLoC", description: "State management architecture" },
                            { name: "Dart", description: "Programming language" },
                            { name: "Firebase", description: "Backend services & real-time sync" },
                            { name: "WebSockets", description: "Real-time communication" },
                            { name: "SQLite", description: "Local database for offline storage" },
                            { name: "REST API", description: "Server communication" },
                            { name: "JWT", description: "Authentication & authorization" },
                        ].map((tech, index) => (
                            <motion.div
                                key={tech.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                            >
                                <Card className="p-6 text-center hover:shadow-lg transition-shadow bg-card/50 backdrop-blur-sm">
                                    <CardContent className="p-0">
                                        <div className="text-lg font-semibold mb-2">{tech.name}</div>
                                        <div className="text-sm text-muted-foreground">{tech.description}</div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Results */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4">Results & Impact</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            The platform delivered significant improvements in operational efficiency and user experience.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Operational Efficiency",
                                description: "75% reduction in workflow setup time",
                                icon: Zap,
                                color: "text-green-500",
                            },
                            {
                                title: "User Adoption",
                                description: "95% user adoption rate within 2 months",
                                icon: Users,
                                color: "text-blue-500",
                            },
                            {
                                title: "System Reliability",
                                description: "99.9% uptime with zero data loss",
                                icon: Shield,
                                color: "text-purple-500",
                            },
                        ].map((result, index) => (
                            <motion.div
                                key={result.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                            >
                                <Card className="p-8 text-center bg-gradient-to-br from-card to-primary/5 border-primary/20">
                                    <CardContent className="p-0">
                                        <result.icon className={`w-12 h-12 mx-auto mb-4 ${result.color}`} />
                                        <h3 className="text-xl font-semibold mb-2">{result.title}</h3>
                                        <p className="text-muted-foreground">{result.description}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl font-bold mb-4">Ready to Build Something Amazing?</h2>
                        <p className="text-xl mb-8 opacity-90">
                            Let&apos;s discuss how I can help bring your next project to life.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" variant="secondary" className="rounded-xl">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                View Other Projects
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-primary">
                                <Globe className="w-4 h-4 mr-2" />
                                Get In Touch
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}