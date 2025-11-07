import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, MessageSquare, BookOpen, Users, LayoutDashboard, TestTube2, Star } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { AppLogo } from '@/components/app-logo';
import placeHolderImage from '@/lib/placeholder-images.json';

const features = [
  {
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
    title: 'AI-Guided Support',
    description: 'Get instant, confidential support from our AI chatbot trained to provide coping strategies.',
  },
  {
    icon: <CheckCircle className="h-8 w-8 text-primary" />,
    title: 'Counseling Booking',
    description: 'Easily book confidential appointments with on-campus counselors.',
  },
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: 'Resource Hub',
    description: 'Access a rich library of videos, audio, and guides for mental wellness.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Peer Support Forum',
    description: 'Connect with peers in a safe, moderated forum to share experiences.',
  },
  {
    icon: <TestTube2 className="h-8 w-8 text-primary" />,
    title: 'Self-Assessments',
    description: 'Use standard tools like PHQ-9 & GAD-7 to understand your mental state.',
  },
  {
    icon: <LayoutDashboard className="h-8 w-8 text-primary" />,
    title: 'Analytics Dashboard',
    description: 'Anonymized data insights for institutions to improve student support.',
  },
];

export default function Home() {
  const heroImage = placeHolderImage.placeholderImages.find(p => p.id === "hero-landing");
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <AppLogo />
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/pricing">Pricing</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="py-20 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">
                Your Safe Space for Mental Wellness on Campus
              </h1>
              <p className="text-lg text-muted-foreground">
                Student MindSpace offers confidential support, resources, and connections to help you navigate the challenges of student life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/dashboard">Explore Features</Link>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/pricing">View Plans</Link>
                </Button>
              </div>
            </div>
            <div className="relative h-80 w-full rounded-2xl overflow-hidden shadow-2xl">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  style={{ objectFit: 'cover' }}
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              )}
            </div>
          </div>
        </section>

        <section id="features" className="py-20 md:py-24 bg-secondary/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">A Complete Mental Health Toolkit</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Everything you need to support your mental well-being, integrated in one platform.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature) => (
                <Card key={feature.title} className="bg-background/80 backdrop-blur-sm border-primary/10 shadow-lg hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300">
                  <CardHeader className="flex flex-row items-center gap-4">
                    {feature.icon}
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

         <section className="py-20 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
             <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Trusted by Students & Institutions</h2>
             <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">We are committed to providing a secure and effective platform for mental health support.</p>
             <div className="flex justify-center items-center gap-4">
                <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />)}
                </div>
                <p className="font-medium">4.9/5.0 rating from 1,000+ student reviews</p>
             </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row justify-between items-center">
          <AppLogo />
          <p className="text-sm text-muted-foreground mt-4 sm:mt-0">
            &copy; {new Date().getFullYear()} Student MindSpace. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
