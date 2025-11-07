'use client';

import { useParams } from 'next/navigation';
import { forumTopics } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

export default function ForumTopicPage() {
  const params = useParams();
  const topicId = params.id as string;
  const topic = forumTopics.find(t => t.id === topicId);

  if (!topic) {
    return (
        <div className="text-center py-10">
            <h2 className="text-2xl font-bold">Topic not found</h2>
            <p className="text-muted-foreground">The discussion you're looking for doesn't exist.</p>
            <Button asChild variant="link" className="mt-4">
                <Link href="/forum">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Forum
                </Link>
            </Button>
        </div>
    );
  }

  const replies = [
    { id: 'r1', author: 'Michael R.', text: "I totally get this. The pressure is immense. I've been trying to break down my study sessions into smaller chunks with breaks in between. It seems to help a bit.", authorAvatar: 'https://picsum.photos/seed/5/200/200' },
    { id: 'r2', author: 'Jessica L.', text: "Don't forget to take time for yourself! Even a 15-minute walk outside can make a huge difference for me.", authorAvatar: 'https://picsum.photos/seed/6/200/200' },
  ];

  return (
    <div>
        <Button asChild variant="ghost" className="mb-4">
            <Link href="/forum">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to all topics
            </Link>
        </Button>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">{topic.title}</CardTitle>
          <div className="flex items-center gap-3 pt-2 text-sm text-muted-foreground">
            <Avatar className="h-8 w-8">
                <AvatarImage src={topic.authorAvatar} alt={topic.author} />
                <AvatarFallback>{topic.author.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>Posted by <span className="font-medium text-foreground">{topic.author}</span> &bull; {topic.lastPost}</span>
          </div>
        </CardHeader>
        <CardContent>
            <p className="mb-6">This is the original post content. It would describe the user's feelings about being overwhelmed with final exams, asking for advice and support from the community. The content can be longer and more detailed.</p>
             <Separator />
             <div className="mt-6">
                <h3 className="text-lg font-semibold mb-4">Replies ({replies.length})</h3>
                <div className="space-y-6">
                    {replies.map(reply => (
                         <div key={reply.id} className="flex items-start gap-4">
                            <Avatar className="h-9 w-9 border">
                                <AvatarImage src={reply.authorAvatar} alt={reply.author} />
                                <AvatarFallback>{reply.author.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <p className="font-semibold text-sm">{reply.author}</p>
                                <p className="text-sm text-muted-foreground">{reply.text}</p>
                            </div>
                         </div>
                    ))}
                </div>
             </div>
        </CardContent>
        <CardFooter className="border-t pt-6">
            <form className="flex w-full items-center space-x-2">
                <Input placeholder="Write a reply..." />
                <Button type="submit">
                <Send className="h-4 w-4" />
                <span className="sr-only">Send Reply</span>
                </Button>
            </form>
        </CardFooter>
      </Card>
    </div>
  );
}
