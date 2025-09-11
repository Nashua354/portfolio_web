import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { ArrowLeft, ExternalLink, Github, Smartphone, Globe, Database, Zap } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Projects - Nitish Sahani',
    description: 'Explore the mobile apps and web applications built by Nitish Sahani.',
};

export default function ProjectsPage() {
    const projects = [
        {
            id: 'bounce-ops-control',
            title: 'Bounce Operations App',
            description: 'Operations app for bike rental company with 1M+ installs and 15K+ bikes across India. Built with Flutter for 5 different business use cases with micro frontend architecture.',
            image: '/images/bounce-ops-control.jpg',
            category: 'Mobile App',
            technologies: ['Flutter', 'BLoC', 'Micro Frontend', 'Scalability'],
            features: ['1M+ installs', '15K+ bikes', '5 business use cases', 'Micro frontend architecture'],
            status: 'Live',
            year: '2021'
        },
        {
            id: 'slashpay',
            title: 'Slashpay.app',
            description: 'Progressive Web App facilitating doctor-patient interaction with Q&A sessions, chats, video calls, and comprehensive medical record tracking.',
            image: '/images/slashpay.jpg',
            category: 'PWA',
            technologies: ['Flutter', 'PWA', 'Healthcare', 'Video Calls'],
            features: ['Doctor-patient interaction', 'Q&A sessions', 'Video calls', 'Medical records'],
            status: 'Live',
            year: '2021'
        },
        {
            id: 'fittshell',
            title: 'Fittshell Fitness App',
            description: 'Fitness social app with Instagram-like features including posts, comments, likes, chat support, workout tracking, and diet management.',
            image: '/images/fittshell.jpg',
            category: 'Mobile App',
            technologies: ['Flutter', 'Social', 'Fitness', 'Notifications'],
            features: ['Social posts', 'Workout tracking', 'Diet management', 'Chat support'],
            status: 'MVP',
            year: '2023'
        },
        {
            id: 'zealth-ai',
            title: 'Zealth-ai Healthcare',
            description: 'PWA for doctor-patient interaction with patient history maintenance, medical record tracking, and seamless communication features.',
            image: '/images/zealth-ai.jpg',
            category: 'PWA',
            technologies: ['Flutter', 'PWA', 'Healthcare', 'Patient Records'],
            features: ['Patient history', 'Medical records', 'Communication', 'Healthcare management'],
            status: 'Live',
            year: '2020'
        },
        {
            id: 'dating-app',
            title: 'Dating App (50K+ installs)',
            description: 'Dating application with 50,000+ installations featuring scalable architecture and chatting module using Scope Model State Management.',
            image: '/images/dating-app.jpg',
            category: 'Mobile App',
            technologies: ['Flutter', 'Dating', 'Chat', 'State Management'],
            features: ['50K+ installs', 'Chat module', 'Scalable architecture', 'Scope Model'],
            status: 'Live',
            year: '2018'
        },
        {
            id: 'swipe-bet',
            title: 'Swipe Bet App',
            description: 'Swipe Bet application with Tinder-like UI using Flutter and Scope Model State Management, showcasing expertise in intuitive UI design.',
            image: '/images/swipe-bet.jpg',
            category: 'Mobile App',
            technologies: ['Flutter', 'Tinder-like UI', 'Scope Model', 'State Management'],
            features: ['Tinder-like UI', 'Swipe functionality', 'State management', 'Intuitive design'],
            status: 'Live',
            year: '2018'
        }
    ];

    const categories = ['All', 'Mobile App', 'PWA', 'Healthcare', 'Social'];

    return (
        <div className="min-h-screen hero-gradient-light dark:hero-gradient-dark">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-16 items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl grid place-items-center brand-gradient text-white">
                            <Smartphone className="w-5 h-5" />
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
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            My <span className="text-primary">Projects</span>
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            A collection of mobile apps, web applications, and digital solutions I&apos;ve built.
                        </p>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {categories.map((category) => (
                            <Button
                                key={category}
                                variant={category === 'All' ? 'default' : 'outline'}
                                className="rounded-xl"
                            >
                                {category}
                            </Button>
                        ))}
                    </div>

                    {/* Projects Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project) => (
                            <Card key={project.id} className="group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500 rounded-2xl overflow-hidden">
                                {/* Project Image Placeholder */}
                                <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/40 relative overflow-hidden">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-6xl font-bold text-primary/60">
                                            {project.category === 'Mobile App' ? <Smartphone className="w-16 h-16" /> : <Globe className="w-16 h-16" />}
                                        </div>
                                    </div>
                                    <div className="absolute top-4 right-4">
                                        <Badge variant="secondary" className="bg-white/90 text-black">
                                            {project.status}
                                        </Badge>
                                    </div>
                                </div>

                                <CardHeader className="pb-4">
                                    <div className="flex items-start justify-between mb-2">
                                        <CardTitle className="text-xl group-hover:text-primary transition-colors">
                                            {project.title}
                                        </CardTitle>
                                        <Badge variant="outline" className="text-xs">
                                            {project.year}
                                        </Badge>
                                    </div>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        {project.description}
                                    </p>
                                </CardHeader>

                                <CardContent className="space-y-4">
                                    {/* Technologies */}
                                    <div>
                                        <h4 className="font-semibold text-sm mb-2">Technologies</h4>
                                        <div className="flex flex-wrap gap-1">
                                            {project.technologies.map((tech) => (
                                                <Badge key={tech} variant="secondary" className="text-xs">
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Features */}
                                    <div>
                                        <h4 className="font-semibold text-sm mb-2">Key Features</h4>
                                        <ul className="text-xs text-muted-foreground space-y-1">
                                            {project.features.slice(0, 3).map((feature, index) => (
                                                <li key={index} className="flex items-center gap-2">
                                                    <Zap className="w-3 h-3 text-primary" />
                                                    {feature}
                                                </li>
                                            ))}
                                            {project.features.length > 3 && (
                                                <li className="text-primary">+{project.features.length - 3} more features</li>
                                            )}
                                        </ul>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-2 pt-2">
                                        <Button asChild size="sm" className="flex-1 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                            <Link href={`/work/${project.id}`}>
                                                View Details
                                            </Link>
                                        </Button>
                                        <Button variant="outline" size="sm" className="rounded-xl group-hover:border-primary group-hover:text-primary transition-colors">
                                            <ExternalLink className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Call to Action */}
                    <div className="text-center mt-16">
                        <h3 className="text-2xl font-semibold mb-4">Interested in Working Together?</h3>
                        <p className="text-muted-foreground mb-6">
                            I&apos;m always excited to take on new challenges and create amazing digital experiences.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors"
                        >
                            Start a Project
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
}