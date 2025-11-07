import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { resources } from '@/lib/data';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { PlayCircle, Mic, BookText, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const typeIcons: { [key: string]: React.ReactNode } = {
    video: <PlayCircle className="h-5 w-5" />,
    audio: <Mic className="h-5 w-5" />,
    guide: <BookText className="h-5 w-5" />,
};

export default function ResourcesPage() {
  return (
    <div>
        <div className="mb-8">
            <h1 className="text-3xl font-bold font-headline">Resource Hub</h1>
            <p className="text-muted-foreground">A curated library of videos, audio, and guides for your mental wellness.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map(resource => (
                <Card key={resource.id} className="overflow-hidden hover:shadow-primary/10 transition-shadow flex flex-col group">
                    <CardHeader className="p-0">
                        <div className="relative h-48 w-full">
                            <Image
                                src={resource.imageUrl}
                                alt={resource.description}
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                            <div className="absolute top-3 right-3">
                                <Badge variant="secondary" className="capitalize backdrop-blur-sm bg-background/70 flex items-center gap-2">
                                    {typeIcons[resource.type]}
                                    <span>{resource.type}</span>
                                </Badge>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-4 flex-grow">
                        <CardTitle className="text-lg font-headline mb-2">{resource.title}</CardTitle>
                        <CardDescription>{resource.description}</CardDescription>
                    </CardContent>
                    <CardFooter className="p-4 bg-muted/50">
                        <Button variant="link" asChild className="p-0 font-semibold">
                            <Link href={resource.url} target="_blank" rel="noopener noreferrer">
                                {resource.type === 'video' ? 'Watch Now' : resource.type === 'audio' ? 'Listen Now' : 'Read Guide'}
                                <ArrowRight className="ml-2 h-4 w-4 transform transition-transform group-hover:translate-x-1" />
                            </Link>
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    </div>
  );
}
