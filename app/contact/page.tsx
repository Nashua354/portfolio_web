import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, MessageCircle, Github, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Contact - Nitish Sahani',
    description: 'Get in touch with Nitish Sahani for mobile app development and software engineering opportunities.',
};

export default function ContactPage() {
    return (
        <div className="min-h-screen hero-gradient-light dark:hero-gradient-dark">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-16 items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl grid place-items-center brand-gradient text-white">
                            <MessageCircle className="w-5 h-5" />
                        </div>
                        <span className="font-semibold">Nitish Sahani</span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                            <ArrowLeft className="w-4 h-4" />
                            Back to Home
                        </Link>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto">
                    {/* Hero Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Let&apos;s <span className="text-primary">Connect</span>
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Ready to start your next project? I&apos;d love to hear from you and discuss how we can work together.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <Card className="hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                            <CardHeader>
                                <CardTitle>Send me a message</CardTitle>
                                <p className="text-muted-foreground">
                                    Fill out the form below and I&apos;ll get back to you as soon as possible.
                                </p>
                            </CardHeader>
                            <CardContent>
                                <form className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="firstName" className="block text-sm font-medium mb-2">
                                                First Name
                                            </label>
                                            <input
                                                type="text"
                                                id="firstName"
                                                name="firstName"
                                                className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                                                placeholder="Your first name"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="lastName" className="block text-sm font-medium mb-2">
                                                Last Name
                                            </label>
                                            <input
                                                type="text"
                                                id="lastName"
                                                name="lastName"
                                                className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                                                placeholder="Your last name"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                                            placeholder="your.email@example.com"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="company" className="block text-sm font-medium mb-2">
                                            Company (Optional)
                                        </label>
                                        <input
                                            type="text"
                                            id="company"
                                            name="company"
                                            className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                                            placeholder="Your company name"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="projectType" className="block text-sm font-medium mb-2">
                                            Project Type
                                        </label>
                                        <select
                                            id="projectType"
                                            name="projectType"
                                            className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                                        >
                                            <option value="">Select project type</option>
                                            <option value="mobile-app">Mobile App Development</option>
                                            <option value="web-app">Web Application</option>
                                            <option value="consulting">Technical Consulting</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={6}
                                            className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-none"
                                            placeholder="Tell me about your project, timeline, and any specific requirements..."
                                            required
                                        />
                                    </div>

                                    <Button type="submit" className="w-full rounded-xl hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transition-all duration-300">
                                        Send Message
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        {/* Contact Information */}
                        <div className="space-y-8">
                            {/* Contact Details */}
                            <Card className="hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                                <CardHeader>
                                    <CardTitle>Get in touch</CardTitle>
                                    <p className="text-muted-foreground">
                                        Prefer to reach out directly? Here are my contact details.
                                    </p>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                            <Mail className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-semibold">Email</p>
                                            <p className="text-muted-foreground">nitishssahani@gmail.com</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                            <Phone className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-semibold">Phone</p>
                                            <p className="text-muted-foreground">+91 9958212050</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                            <MapPin className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-semibold">Location</p>
                                            <p className="text-muted-foreground">India</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                            <Calendar className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-semibold">Response Time</p>
                                            <p className="text-muted-foreground">Within 24 hours</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Social Links */}
                            <Card className="hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                                <CardHeader>
                                    <CardTitle>Follow me</CardTitle>
                                    <p className="text-muted-foreground">
                                        Connect with me on social media and professional networks.
                                    </p>
                                </CardHeader>
                                <CardContent>
                                    <div className="flex gap-4">
                                        <Button variant="outline" size="lg" className="flex-1 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors">
                                            <Github className="w-5 h-5 mr-2" />
                                            GitHub
                                        </Button>
                                        <Button variant="outline" size="lg" className="flex-1 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors">
                                            <Linkedin className="w-5 h-5 mr-2" />
                                            LinkedIn
                                        </Button>
                                        <Button variant="outline" size="lg" className="flex-1 rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors">
                                            <Twitter className="w-5 h-5 mr-2" />
                                            Twitter
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Quick Actions */}
                            <Card className="hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                                <CardHeader>
                                    <CardTitle>Quick actions</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <Button asChild variant="outline" className="w-full rounded-xl justify-start hover:bg-primary hover:text-primary-foreground transition-colors">
                                        <a href="https://calendly.com/nitishsahani/app-dev-disc" target="_blank" rel="noopener noreferrer">
                                            <Calendar className="w-4 h-4 mr-2" />
                                            Book a Call
                                        </a>
                                    </Button>
                                    <Button asChild variant="outline" className="w-full rounded-xl justify-start hover:bg-primary hover:text-primary-foreground transition-colors">
                                        <a href="https://wa.me/919958212050" target="_blank" rel="noopener noreferrer">
                                            <MessageCircle className="w-4 h-4 mr-2" />
                                            WhatsApp me
                                        </a>
                                    </Button>
                                    <Button asChild variant="outline" className="w-full rounded-xl justify-start hover:bg-primary hover:text-primary-foreground transition-colors">
                                        <Link href="/projects">
                                            View My Work
                                        </Link>
                                    </Button>
                                    <Button asChild variant="outline" className="w-full rounded-xl justify-start hover:bg-primary hover:text-primary-foreground transition-colors">
                                        <Link href="/about">
                                            Learn More About Me
                                        </Link>
                                    </Button>
                                    <Button asChild variant="outline" className="w-full rounded-xl justify-start hover:bg-primary hover:text-primary-foreground transition-colors">
                                        <a href="mailto:nitishssahani@gmail.com">
                                            Send Email Directly
                                        </a>
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}