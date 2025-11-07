import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const studentFeatures = [
    'AI-Guided Support Chat',
    'Self-Assessment Tools',
    'Resource Hub Access',
    'Peer Support Forum',
    '2 Counselor Sessions/month',
];

const institutionFeatures = [
    'All Student Features for your members',
    'Admin Analytics Dashboard',
    'Customizable Resources',
    'Dedicated Support',
    'Priority Onboarding',
];


export default function PricingPage() {
  return (
    <div className="container mx-auto py-12">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold font-headline">Subscription Plans</h1>
            <p className="text-lg text-muted-foreground mt-2">Choose the plan that's right for you or your institution.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            <Card className="flex flex-col transition-all hover:shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-headline">For Students</CardTitle>
                    <CardDescription>Individual access to all core features.</CardDescription>
                    <div className="mt-4">
                        <span className="text-4xl font-bold">₹400</span>
                        <span className="text-muted-foreground">/month</span>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                    <ul className="space-y-3">
                        {studentFeatures.map(feature => (
                            <li key={feature} className="flex items-start">
                                <Check className="h-5 w-5 text-accent mr-3 flex-shrink-0 mt-1" />
                                <span className="text-muted-foreground">{feature}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" size="lg">Subscribe Now</Button>
                </CardFooter>
            </Card>

            <Card className="flex flex-col border-primary/50 shadow-primary/10 shadow-lg">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-headline">For Institutions</CardTitle>
                    <CardDescription>Comprehensive support for your entire student body.</CardDescription>
                     <div className="mt-4">
                        <span className="text-4xl font-bold">Contact Us</span>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                     <ul className="space-y-3">
                        {institutionFeatures.map(feature => (
                            <li key={feature} className="flex items-start">
                                <Check className="h-5 w-5 text-accent mr-3 flex-shrink-0 mt-1" />
                                <span className="text-muted-foreground">{feature}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
                <CardFooter>
                    <Button className="w-full" size="lg" variant="default">Get a Quote</Button>
                </CardFooter>
            </Card>
        </div>
    </div>
  );
}
