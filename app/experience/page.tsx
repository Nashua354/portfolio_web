import { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/theme-toggle';
import { ArrowLeft, Calendar, MapPin, Users, TrendingUp, Code, Award, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Experience - Nitish Sahani',
    description: 'Detailed work experience and career timeline of Nitish Sahani, mobile app developer.',
};

export default function ExperiencePage() {
    const experiences = [
        {
            id: 'xpertech-current',
            company: 'Xpertech Solutions',
            position: 'Senior Software Engineer',
            duration: '2025 - Present',
            location: 'Remote',
            type: 'Full-time',
            description: 'Working as a full-time Flutter developer, building and enhancing client mobile apps for Android and iOS. Designing scalable features, implementing complex UI components, and integrating backend APIs while ensuring smooth performance and reliability.',
            achievements: [
                'Building and enhancing client mobile apps for Android and iOS',
                'Designing scalable features and complex UI components',
                'Integrating backend APIs with smooth performance',
                'Collaborating with remote team on code reviews and deployments'
            ],
            technologies: ['Flutter', 'Firebase', 'State Management', 'Mobile Architecture'],
            color: 'from-blue-500/20 to-blue-500/5'
        },
        {
            id: 'attentive-2024',
            company: 'Attentive',
            position: 'Senior Software Engineer',
            duration: '2024',
            location: 'Remote',
            type: 'Full-time',
            description: 'Led a team of four developers to build three mobile applications, driving the company&apos;s ARR from $2M to $5M. Focused on architecting applications for stability and flexibility, enabling seamless dynamic updates with robustness.',
            achievements: [
                'Led team of 4 developers to build 3 mobile applications',
                'Drove company ARR from $2M to $5M',
                'Architected applications for stability and flexibility',
                'Spearheaded creation of backend mobile APIs using Python and Django',
                'Enhanced overall efficiency, scalability, and functionality'
            ],
            technologies: ['Flutter', 'Python', 'Django', 'Team Leadership', 'Architecture'],
            color: 'from-green-500/20 to-green-500/5'
        },
        {
            id: 'zestmoney-2022',
            company: 'Zestmoney',
            position: 'Software Engineer - II',
            duration: '2022',
            location: 'Remote',
            type: 'Full-time',
            description: 'Led the migration of Android app to iOS, optimizing user interface to adhere to iOS design principles while retaining core functionality. Leveraged Flutter&apos;s cross-platform capabilities to craft responsive UI adaptable to diverse iOS devices.',
            achievements: [
                'Led migration of Android app to iOS',
                'Optimized UI to adhere to iOS design principles',
                'Retained core functionality during platform migration',
                'Collaborated closely with iOS developers',
                'Integrated platform-specific features for enhanced usability',
                'Ensured compatibility and stability across iOS versions'
            ],
            technologies: ['Flutter', 'iOS', 'Android', 'Cross-platform', 'UI/UX'],
            color: 'from-purple-500/20 to-purple-500/5'
        },
        {
            id: 'leadsquared-2023',
            company: 'Leadsquared',
            position: 'Senior Software Engineer',
            duration: '2023',
            location: 'Remote',
            type: 'Full-time',
            description: 'Led a team in creating an automation tool for dynamic UI app shipping. Built a solution orchestrating app shipping while dynamically adjusting UI elements. Delivered an efficient automation tool through precise planning and execution.',
            achievements: [
                'Led team in creating automation tool for dynamic UI app shipping',
                'Built solution orchestrating app shipping with dynamic UI elements',
                'Delivered efficient automation tool through precise planning',
                'Showcased commitment to innovation and evolving app development demands'
            ],
            technologies: ['Flutter', 'Automation', 'Dynamic UI', 'Team Leadership'],
            color: 'from-orange-500/20 to-orange-500/5'
        },
        {
            id: 'bounce-2021',
            company: 'Bounce',
            position: 'Software Engineer II',
            duration: '2021',
            location: 'Remote',
            type: 'Full-time',
            description: 'Led development of key modules for cross-platform mobile applications, specializing in Flutter framework and state management solutions. Built operations app for bike rental company with 1M+ installs and 15K+ bikes across India.',
            achievements: [
                'Built operations app for bike rental company with 1M+ installs',
                'Managed 15K+ bikes across India with huge operations team',
                'Built single operations app for 5 different business use cases',
                'Implemented micro frontend/micro services architecture',
                'Used Bloc Pattern State management for scalability',
                'Created website using Flutter-web for complex JSON generation'
            ],
            technologies: ['Flutter', 'BLoC', 'Micro Frontend', 'Scalability', 'Flutter Web'],
            color: 'from-red-500/20 to-red-500/5'
        },
        {
            id: 'geekyants-2018',
            company: 'Geekyants',
            position: 'Software Engineer',
            duration: '2018',
            location: 'Remote',
            type: 'Full-time',
            description: 'Led development of key modules for cross-platform mobile applications, specializing in Flutter framework and state management solutions. Contributed to multiple projects including voice-controlled apps, dating apps, and swipe bet applications.',
            achievements: [
                'Built multi-module voice-controlled app with background location fetching',
                'Contributed to dating application with 50,000+ installations',
                'Built chatting module using Scope Model State Management',
                'Developed Swipe Bet application with Tinder-like UI',
                'Showcased expertise in intuitive UI design and complex state management'
            ],
            technologies: ['Flutter', 'Scope Model', 'Voice Control', 'Dating Apps', 'State Management'],
            color: 'from-indigo-500/20 to-indigo-500/5'
        }
    ];

    const freelanceExperiences = [
        {
            id: 'slashpay-2021',
            company: 'Slashpay.app',
            position: 'Flutter Developer',
            duration: '2021',
            type: 'Freelance',
            description: 'Led development from conceptualization to deployment on Play Store and App Store. Streamlined user interaction by enabling seamless signup, login, and wallet-based payments through unique IDs.',
            achievements: [
                'Complete app development from concept to deployment',
                'Deployed on both Play Store and App Store',
                'Implemented seamless signup and login functionality',
                'Built wallet-based payment system with unique IDs',
                'Integrated robust security measures for user transactions'
            ],
            technologies: ['Flutter', 'Payments', 'Security', 'App Store', 'Play Store']
        },
        {
            id: 'zealth-ai-2020',
            company: 'Zealth-ai',
            position: 'Flutter Developer',
            duration: '2020',
            type: 'Freelance',
            description: 'Developed a Progressive Web App (PWA) facilitating doctor-patient interaction, patient history maintenance, and medical record tracking. Users could engage in Q&A sessions, chats, or video calls for urgent matters.',
            achievements: [
                'Built Progressive Web App (PWA) for healthcare',
                'Facilitated doctor-patient interaction',
                'Implemented patient history maintenance',
                'Built medical record tracking system',
                'Enabled Q&A sessions, chats, and video calls'
            ],
            technologies: ['Flutter', 'PWA', 'Healthcare', 'Video Calls', 'Medical Records']
        },
        {
            id: 'fittshell-2023',
            company: 'Fittshell',
            position: 'Flutter Developer',
            duration: '2023',
            type: 'Freelance',
            description: 'Led creation of fitness social app from scratch to MVP stage. Featured login, signup, social posts, comments, likes, chat support, and fitness tools for tracking workouts and diet. Users received notifications and reminders for enhanced engagement.',
            achievements: [
                'Led creation of fitness social app from scratch to MVP',
                'Built Instagram-like social features (posts, comments, likes)',
                'Implemented chat support and fitness tools',
                'Added workout and diet tracking functionality',
                'Built notification and reminder system for engagement'
            ],
            technologies: ['Flutter', 'Social Media', 'Fitness', 'MVP', 'Notifications']
        }
    ];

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
                <div className="max-w-6xl mx-auto">
                    {/* Hero Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            My <span className="text-primary">Experience</span>
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            6+ years of mobile app development experience across startups and enterprise companies.
                        </p>
                    </div>

                    {/* Full-time Experience */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                            <Users className="w-8 h-8 text-primary" />
                            Full-time Experience
                        </h2>
                        <div className="space-y-8">
                            {experiences.map((exp, index) => (
                                <Card key={exp.id} className={`hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 rounded-2xl overflow-hidden ${exp.color}`}>
                                    <CardHeader className="pb-4">
                                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                                            <div>
                                                <CardTitle className="text-2xl mb-2">{exp.position}</CardTitle>
                                                <div className="flex items-center gap-2 text-lg font-semibold text-primary mb-2">
                                                    {exp.company}
                                                    <Badge variant="outline" className="text-xs">
                                                        {exp.type}
                                                    </Badge>
                                                </div>
                                                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                                    <div className="flex items-center gap-1">
                                                        <Calendar className="w-4 h-4" />
                                                        {exp.duration}
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <MapPin className="w-4 h-4" />
                                                        {exp.location}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {exp.technologies.map((tech) => (
                                                    <Badge key={tech} variant="secondary" className="text-xs">
                                                        {tech}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-muted-foreground leading-relaxed">
                                            {exp.description}
                                        </p>
                                        <div>
                                            <h4 className="font-semibold mb-3 flex items-center gap-2">
                                                <Award className="w-4 h-4 text-primary" />
                                                Key Achievements
                                            </h4>
                                            <ul className="space-y-2">
                                                {exp.achievements.map((achievement, idx) => (
                                                    <li key={idx} className="flex items-start gap-2 text-sm">
                                                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                                        {achievement}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Freelance Experience */}
                    <div className="mb-16">
                        <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                            <TrendingUp className="w-8 h-8 text-primary" />
                            Freelance Experience
                        </h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {freelanceExperiences.map((exp) => (
                                <Card key={exp.id} className="hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 rounded-2xl">
                                    <CardHeader>
                                        <div className="flex items-center justify-between mb-2">
                                            <CardTitle className="text-lg">{exp.position}</CardTitle>
                                            <Badge variant="outline" className="text-xs">
                                                {exp.type}
                                            </Badge>
                                        </div>
                                        <div className="text-primary font-semibold">{exp.company}</div>
                                        <div className="text-sm text-muted-foreground">{exp.duration}</div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <p className="text-sm text-muted-foreground leading-relaxed">
                                            {exp.description}
                                        </p>
                                        <div>
                                            <h4 className="font-semibold text-sm mb-2">Key Achievements</h4>
                                            <ul className="space-y-1">
                                                {exp.achievements.slice(0, 3).map((achievement, idx) => (
                                                    <li key={idx} className="flex items-start gap-2 text-xs">
                                                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                                                        {achievement}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="flex flex-wrap gap-1">
                                            {exp.technologies.map((tech) => (
                                                <Badge key={tech} variant="secondary" className="text-xs">
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>

                    {/* Skills Summary */}
                    <Card className="hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                        <CardHeader>
                            <CardTitle className="text-2xl">Technical Expertise</CardTitle>
                            <p className="text-muted-foreground">
                                Technologies and frameworks I&apos;ve worked with throughout my career
                            </p>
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
                                    <h4 className="font-semibold mb-3">State Management</h4>
                                    <div className="flex flex-wrap gap-2">
                                        <Badge variant="secondary">BLoC</Badge>
                                        <Badge variant="secondary">Provider</Badge>
                                        <Badge variant="secondary">Riverpod</Badge>
                                        <Badge variant="secondary">MobX</Badge>
                                        <Badge variant="secondary">Scope Model</Badge>
                                        <Badge variant="secondary">Clean Architecture</Badge>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Call to Action */}
                    <div className="text-center mt-16">
                        <h3 className="text-2xl font-semibold mb-4">Ready to Work Together?</h3>
                        <p className="text-muted-foreground mb-6">
                            Let&apos;s discuss how my experience can help bring your mobile app ideas to life.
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
                                View My Projects
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}