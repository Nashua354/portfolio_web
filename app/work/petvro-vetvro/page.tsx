"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, Heart, Users, Zap, Shield, Smartphone, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function PetVroVetVroCaseStudy() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-green-500/5">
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
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-green-500 to-green-600 text-white flex items-center justify-center">
                            <Heart className="w-5 h-5" />
                        </div>
                        <span className="font-semibold">PetVro / VetVro</span>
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
                        <div className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full bg-green-500/10 mb-6">
                            <Heart className="w-4 h-4" />
                            Pet Health Platform
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                            PetVro / VetVro
                        </h1>
                        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                            A comprehensive two-sided pet health platform connecting pet owners with veterinarians.
                            Features health reminders, medical records, vet consultations, and secure data sharing.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Button size="lg" className="rounded-xl bg-green-500 hover:bg-green-600">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                View PetVro App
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
                            { icon: Users, label: "Pet Owners", value: "25k+" },
                            { icon: Heart, label: "Veterinarians", value: "500+" },
                            { icon: Zap, label: "Health Records", value: "100k+" },
                            { icon: Shield, label: "Data Security", value: "HIPAA" },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                            >
                                <Card className="text-center p-6 bg-gradient-to-br from-card to-green-500/5 border-green-500/20">
                                    <CardContent className="p-0">
                                        <stat.icon className="w-8 h-8 mx-auto mb-3 text-green-500" />
                                        <div className="text-3xl font-bold text-green-500">{stat.value}</div>
                                        <div className="text-sm text-muted-foreground">{stat.label}</div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Platform Overview */}
            <section className="py-16 bg-gradient-to-r from-green-500/5 to-transparent">
                <div className="max-w-6xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4">Two-Sided Platform</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Connecting pet owners with veterinarians through a comprehensive health management ecosystem.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <Card className="p-8 bg-gradient-to-br from-green-500/10 to-transparent border-green-500/20">
                                <CardHeader className="pb-4">
                                    <CardTitle className="flex items-center gap-3 text-green-600">
                                        <Users className="w-6 h-6" />
                                        PetVro (Pet Owners)
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-2">
                                            <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                                            <span>Pet health records and medical history</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                                            <span>Vaccination and medication reminders</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                                            <span>Vet appointment booking and management</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                                            <span>Emergency contact and vet finder</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <div className="w-2 h-2 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                                            <span>Photo sharing and health tracking</span>
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <Card className="p-8 bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/20">
                                <CardHeader className="pb-4">
                                    <CardTitle className="flex items-center gap-3 text-blue-600">
                                        <Heart className="w-6 h-6" />
                                        VetVro (Veterinarians)
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                            <span>Patient management and records</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                            <span>Appointment scheduling and calendar</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                            <span>Prescription management and e-prescribing</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                            <span>Telemedicine and video consultations</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                            <span>Billing and payment processing</span>
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Key Features */}
            <section className="py-16">
                <div className="max-w-6xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4">Key Features</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Comprehensive health management tools for both pet owners and veterinarians.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                title: "Health Records",
                                description: "Comprehensive medical history, vaccinations, and treatment records",
                                icon: Heart,
                                color: "text-green-500",
                            },
                            {
                                title: "Reminder System",
                                description: "Smart notifications for vaccinations, medications, and appointments",
                                icon: Zap,
                                color: "text-yellow-500",
                            },
                            {
                                title: "Vet Panel",
                                description: "Professional dashboard for veterinarians to manage patients",
                                icon: Users,
                                color: "text-blue-500",
                            },
                            {
                                title: "Secure Sharing",
                                description: "HIPAA-compliant data sharing between pet owners and vets",
                                icon: Shield,
                                color: "text-purple-500",
                            },
                            {
                                title: "Telemedicine",
                                description: "Video consultations and remote health monitoring",
                                icon: Smartphone,
                                color: "text-indigo-500",
                            },
                            {
                                title: "Analytics",
                                description: "Health trends, insights, and predictive analytics",
                                icon: Globe,
                                color: "text-pink-500",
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
                                        <feature.icon className={`w-8 h-8 mb-4 ${feature.color}`} />
                                        <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                                        <p className="text-muted-foreground text-sm">{feature.description}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="py-16 bg-gradient-to-r from-green-500/5 to-transparent">
                <div className="max-w-6xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4">Technology Stack</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Secure, scalable technologies for healthcare applications.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { name: "Flutter", description: "Cross-platform mobile development" },
                            { name: "Django REST", description: "Backend API framework" },
                            { name: "PostgreSQL", description: "Primary database" },
                            { name: "Redis", description: "Caching and sessions" },
                            { name: "AWS S3", description: "File storage and media" },
                            { name: "WebRTC", description: "Video calling functionality" },
                            { name: "JWT", description: "Authentication and authorization" },
                            { name: "HIPAA", description: "Healthcare compliance" },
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
                        <h2 className="text-3xl font-bold mb-4">Impact & Results</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            The platform has transformed pet healthcare management for thousands of users.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "User Adoption",
                                description: "25k+ pet owners and 500+ veterinarians actively using the platform",
                                icon: Users,
                                color: "text-green-500",
                            },
                            {
                                title: "Health Outcomes",
                                description: "40% improvement in preventive care adherence",
                                icon: Heart,
                                color: "text-red-500",
                            },
                            {
                                title: "Efficiency Gains",
                                description: "60% reduction in administrative overhead for vets",
                                icon: Zap,
                                color: "text-yellow-500",
                            },
                        ].map((result, index) => (
                            <motion.div
                                key={result.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                            >
                                <Card className="p-8 text-center bg-gradient-to-br from-card to-green-500/5 border-green-500/20">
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
            <section className="py-16 bg-gradient-to-r from-green-500 to-green-600 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl font-bold mb-4">Ready to Build Healthcare Apps?</h2>
                        <p className="text-xl mb-8 opacity-90">
                            Let&apos;s create secure, compliant healthcare solutions that make a difference.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" variant="secondary" className="rounded-xl">
                                <ExternalLink className="w-4 h-4 mr-2" />
                                View Other Projects
                            </Button>
                            <Button size="lg" variant="outline" className="rounded-xl bg-transparent border-white text-white hover:bg-white hover:text-green-600">
                                <Heart className="w-4 h-4 mr-2" />
                                Get In Touch
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}