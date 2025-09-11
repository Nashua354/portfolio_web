"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, MessageCircle, Users, Zap, Shield, Smartphone, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function ChatModuleCaseStudy() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-blue-500/5">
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
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center">
                            <MessageCircle className="w-5 h-5" />
                        </div>
                        <span className="font-semibold">Chat Module</span>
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
                        <div className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full bg-blue-500/10 mb-6">
                            <MessageCircle className="w-4 h-4" />
                            WhatsApp-Grade Chat System
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                            Realtime Chat Module
                        </h1>
                        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                            A plug-and-play chat solution featuring 1:1 messaging, group chats, media sharing,
                            replies, stickers, typing indicators, read receipts, and push notifications.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Button size="lg" className="rounded-xl bg-blue-500 hover:bg-blue-600">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                View Live Demo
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
                            { icon: MessageCircle, label: "Messages/sec", value: "10k+" },
                            { icon: Users, label: "Concurrent Users", value: "50k+" },
                            { icon: Zap, label: "Latency", value: "<50ms" },
                            { icon: Shield, label: "Uptime", value: "99.99%" },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <Card className="text-center p-6 bg-gradient-to-br from-card to-blue-500/5 border-blue-500/20">
                                    <CardContent className="p-0">
                                        <stat.icon className="w-8 h-8 mx-auto mb-3 text-blue-500" />
                                        <div className="text-3xl font-bold text-blue-500">{stat.value}</div>
                                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-16 bg-gradient-to-r from-blue-500/5 to-transparent">
                <div className="max-w-6xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4">Key Features</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Comprehensive chat functionality with enterprise-grade reliability and performance.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                title: "1:1 & Group Chats",
                                description: "Support for private conversations and group messaging with unlimited participants",
                                icon: Users,
                            },
                            {
                                title: "Media Sharing",
                                description: "Send images, videos, documents, and voice messages with compression and optimization",
                                icon: Smartphone,
                            },
                            {
                                title: "Message Reactions",
                                description: "Emoji reactions, replies, and message threading for better conversation flow",
                                icon: MessageCircle,
                            },
                            {
                                title: "Typing Indicators",
                                description: "Real-time typing status and online presence indicators",
                                icon: Zap,
                            },
                            {
                                title: "Read Receipts",
                                description: "Message delivery and read status tracking with timestamps",
                                icon: Shield,
                            },
                            {
                                title: "Push Notifications",
                                description: "FCM/APNs integration for reliable message delivery across platforms",
                                icon: Globe,
                            },
                        ].map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <Card className="p-6 hover:shadow-lg transition-shadow bg-card/50 backdrop-blur-sm">
                                    <CardContent className="p-0">
                                        <feature.icon className="w-8 h-8 mb-4 text-blue-500" />
                                        <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                                        <p className="text-muted-foreground text-sm">{feature.description}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Architecture */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-3xl font-bold mb-6">Architecture</h2>
                            <div className="space-y-4 text-muted-foreground">
                                <p>
                                    Built with a clean architecture approach using BLoC pattern for state management
                                    and WebSocket connections for real-time communication.
                                </p>
                                <ul className="space-y-2">
                                    <li className="flex items-start gap-2">
                                        <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                        <span>WebSocket connections for real-time messaging</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                        <span>Local SQLite database for offline message storage</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                        <span>Message queuing and retry mechanisms</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                        <span>End-to-end encryption for sensitive conversations</span>
                                    </li>
                                </ul>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <h2 className="text-3xl font-bold mb-6">Performance</h2>
                            <div className="space-y-4">
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium">Message Delivery</span>
                                        <span className="text-sm text-blue-500 font-semibold">&lt;50ms</span>
                                    </div>
                                    <div className="w-full bg-muted rounded-full h-2">
                                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: "95%" }}></div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium">Uptime</span>
                                        <span className="text-sm text-blue-500 font-semibold">99.99%</span>
                                    </div>
                                    <div className="w-full bg-muted rounded-full h-2">
                                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: "99%" }}></div>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm font-medium">Concurrent Users</span>
                                        <span className="text-sm text-blue-500 font-semibold">50k+</span>
                                    </div>
                                    <div className="w-full bg-muted rounded-full h-2">
                                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: "90%" }}></div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="py-16 bg-gradient-to-r from-blue-500/5 to-transparent">
                <div className="max-w-6xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4">Technology Stack</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Modern technologies for scalable, real-time chat functionality.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { name: "Flutter", description: "Cross-platform mobile development" },
                            { name: "BLoC", description: "State management pattern" },
                            { name: "WebSockets", description: "Real-time communication" },
                            { name: "FCM/APNs", description: "Push notifications" },
                            { name: "SQLite", description: "Local message storage" },
                            { name: "Dart", description: "Programming language" },
                            { name: "Clean Architecture", description: "Scalable code structure" },
                            { name: "JWT", description: "Authentication tokens" },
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

            {/* CTA */}
            <section className="py-16 bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl font-bold mb-4">Need a Chat Solution?</h2>
                        <p className="text-xl mb-8 opacity-90">
                            This module can be integrated into any Flutter app in just 5 days.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" variant="secondary" className="rounded-xl">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                View Other Projects
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-blue-600">
                                <MessageCircle className="w-4 h-4 mr-2" />
                                Get In Touch
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}