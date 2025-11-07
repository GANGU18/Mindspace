'use client';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { forumTopics } from '@/lib/data';
import Link from 'next/link';
import { PenSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ForumPage() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">Peer Support Forum</h1>
          <p className="text-muted-foreground">Connect with peers in a safe, moderated space.</p>
        </div>
        <Button>
            <PenSquare className="mr-2 h-4 w-4" />
            Start a Discussion
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="w-[55%]">Topic</TableHead>
                <TableHead className="hidden sm:table-cell text-center">Category</TableHead>
                <TableHead className="hidden md:table-cell text-center">Replies</TableHead>
                <TableHead>Last Post</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {forumTopics.map((topic) => (
                <TableRow key={topic.id}>
                    <TableCell>
                    <div className="flex items-center gap-4">
                        <Avatar className="hidden h-10 w-10 sm:flex">
                            <AvatarImage src={topic.authorAvatar} alt={topic.author} />
                            <AvatarFallback>{topic.author.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <Link href={`/forum/${topic.id}`} className="font-medium hover:underline">{topic.title}</Link>
                            <div className="text-sm text-muted-foreground">by {topic.author}</div>
                        </div>
                    </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-center">
                        <Badge variant="outline">{topic.category}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-center font-medium">{topic.replies}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{topic.lastPost}</TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  );
}
