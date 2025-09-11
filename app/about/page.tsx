import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/theme-toggle';
import { ArrowLeft, Mail, MapPin, Calendar, Code, Award, Users, Phone } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'About - Nitish Sahani',
    description: 'Learn more about Nitish Sahani, a mobile app developer and software engineer.',
};

export default function AboutPage() {
    return (
        <div className="min-h-screen hero-gradient-light dark:hero-gradient-dark">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-16 items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl grid place-items-center brand-gradient text-white">
                            <Code className="w-5 h-5" />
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
                            About <span className="text-primary">Nitish Sahani</span>
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Mobile application developer with over 6 years of experience developing 15+ cross-platform applications. Turning ideas into reality.
                        </p>
                    </div>

                    {/* Profile Image Placeholder */}
                    <div className="flex justify-center mb-12">
                        <div className="w-48 h-48 rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center text-6xl font-bold text-primary/60">
                            NS
                        </div>
                    </div>

                    {/* About Content */}
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                        <Card className="hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Users className="w-5 h-5" />
                                    Who I Am
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground leading-relaxed">
                                    I am a mobile application developer with over 6 years of experience developing 15+ cross-platform applications.
                                    I work as a full-time Flutter developer at Xpertech, building and enhancing client mobile apps for Android and iOS.
                                    I design scalable features, implement complex UI components, and integrate backend APIs while ensuring smooth performance and reliability.
                                </p>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    I have led teams of four developers and driven company ARR from $2M to $5M through mobile application development.
                                    I&apos;m well versed with Flutter, Firebase, AWS, Python, and Django, and I specialize in clean architecture and state management.
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Award className="w-5 h-5" />
                                    What I Do
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div>
                                        <h4 className="font-semibold mb-2">Mobile App Development</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Building cross-platform and native mobile applications using React Native, Flutter, and Swift.
                                        </p>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-2">Backend Development</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Creating robust APIs and server-side solutions using Node.js, Python, and cloud technologies.
                                        </p>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-2">UI/UX Design</h4>
                                        <p className="text-sm text-muted-foreground">
                                            Designing intuitive and beautiful user interfaces that enhance user experience.
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Skills Section */}
                    <Card className="mb-12 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                        <CardHeader>
                            <CardTitle>Technical Skills</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid md:grid-cols-3 gap-6">
                                <div>
                                    <h4 className="font-semibold mb-3">Mobile Development</h4>
                                    <div className="flex flex-wrap gap-2">
                                        <Badge variant="secondary">Flutter</Badge>
                                        <Badge variant="secondary">Dart</Badge>
                                        <Badge variant="secondary">iOS</Badge>
                                        <Badge variant="secondary">Android</Badge>
                                        <Badge variant="secondary">PWA</Badge>
                                        <Badge variant="secondary">Cross-platform</Badge>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-3">Backend & APIs</h4>
                                    <div className="flex flex-wrap gap-2">
                                        <Badge variant="secondary">Python</Badge>
                                        <Badge variant="secondary">Django</Badge>
                                        <Badge variant="secondary">Django REST</Badge>
                                        <Badge variant="secondary">Firebase</Badge>
                                        <Badge variant="secondary">AWS</Badge>
                                        <Badge variant="secondary">API Integration</Badge>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="font-semibold mb-3">State Management & Tools</h4>
                                    <div className="flex flex-wrap gap-2">
                                        <Badge variant="secondary">BLoC</Badge>
                                        <Badge variant="secondary">Provider</Badge>
                                        <Badge variant="secondary">Riverpod</Badge>
                                        <Badge variant="secondary">MobX</Badge>
                                        <Badge variant="secondary">Git</Badge>
                                        <Badge variant="secondary">Clean Architecture</Badge>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Personal Info */}
                    <Card className="mb-12 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                        <CardHeader>
                            <CardTitle>Personal Information</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <MapPin className="w-5 h-5 text-primary" />
                                        <div>
                                            <p className="font-medium">Location</p>
                                            <p className="text-sm text-muted-foreground">India</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Mail className="w-5 h-5 text-primary" />
                                        <div>
                                            <p className="font-medium">Email</p>
                                            <p className="text-sm text-muted-foreground">nitishssahani@gmail.com</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <Calendar className="w-5 h-5 text-primary" />
                                        <div>
                                            <p className="font-medium">Experience</p>
                                            <p className="text-sm text-muted-foreground">6+ Years</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Phone className="w-5 h-5 text-primary" />
                                        <div>
                                            <p className="font-medium">Phone</p>
                                            <p className="text-sm text-muted-foreground">+91 9958212050</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Call to Action */}
                    <div className="text-center">
                        <h3 className="text-2xl font-semibold mb-4">Let&apos;s Work Together</h3>
                        <p className="text-muted-foreground mb-6">
                            I&apos;m always interested in new opportunities and exciting projects.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="/contact"
                                className="px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors"
                            >
                                Get In Touch
                            </Link>
                            <Link
                                href="/projects"
                                className="px-6 py-3 border border-primary text-primary rounded-xl hover:bg-primary/10 transition-colors"
                            >
                                View My Work
                            </Link>
                            <Link
                                href="/experience"
                                className="px-6 py-3 border border-primary text-primary rounded-xl hover:bg-primary/10 transition-colors"
                            >
                                View Experience
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}