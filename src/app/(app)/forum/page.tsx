'use client';
import { useState, useMemo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PenSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, serverTimestamp, addDoc } from 'firebase/firestore';
import { formatDistanceToNow } from 'date-fns';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';


type ForumPost = {
    id: string;
    title: string;
    authorName: string;
    replies: number;
    timestamp: { seconds: number; nanoseconds: number; };
    category: string;
};

export default function ForumPage() {
    const firestore = useFirestore();
    const { user } = useUser();
    const { toast } = useToast();

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [newTopicTitle, setNewTopicTitle] = useState('');
    const [newTopicContent, setNewTopicContent] = useState('');
    const [newTopicCategory, setNewTopicCategory] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const forumPostsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(collection(firestore, 'forum_posts'), orderBy('timestamp', 'desc'));
    }, [firestore]);

    const { data: forumTopics, isLoading } = useCollection<ForumPost>(forumPostsQuery);

    const handleCreateDiscussion = async () => {
        if (!user || !firestore) {
            toast({ variant: 'destructive', title: 'Error', description: 'You must be logged in to create a discussion.' });
            return;
        }
        if (!newTopicTitle || !newTopicContent || !newTopicCategory) {
            toast({ variant: 'destructive', title: 'Error', description: 'Please fill out all fields.' });
            return;
        }
        setIsSubmitting(true);
        try {
            const postsCollection = collection(firestore, 'forum_posts');
            await addDoc(postsCollection, {
                title: newTopicTitle,
                content: newTopicContent,
                category: newTopicCategory,
                studentId: user.uid,
                authorName: user.displayName || 'Anonymous',
                timestamp: serverTimestamp(),
                replies: 0,
            });
            toast({ title: 'Success', description: 'Your discussion has been posted.' });
            setIsDialogOpen(false);
            setNewTopicTitle('');
            setNewTopicContent('');
            setNewTopicCategory('');
        } catch (error: any) {
            toast({ variant: 'destructive', title: 'Error', description: error.message });
        } finally {
            setIsSubmitting(false);
        }
    };
    
    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Peer Support Forum</h1>
                    <p className="text-muted-foreground">Connect with peers in a safe, moderated space.</p>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <PenSquare className="mr-2 h-4 w-4" />
                            Start a Discussion
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Start a New Discussion</DialogTitle>
                            <DialogDescription>
                                Share what's on your mind. Choose a relevant category to help others find your post.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="title" className="text-right">
                                    Title
                                </Label>
                                <Input id="title" value={newTopicTitle} onChange={(e) => setNewTopicTitle(e.target.value)} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="category" className="text-right">
                                    Category
                                </Label>
                                <Input id="category" placeholder="e.g., Academic Stress" value={newTopicCategory} onChange={(e) => setNewTopicCategory(e.target.value)} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-start gap-4">
                                <Label htmlFor="content" className="text-right pt-2">
                                    Content
                                </Label>
                                <Textarea id="content" value={newTopicContent} onChange={(e) => setNewTopicContent(e.target.value)} className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit" onClick={handleCreateDiscussion} disabled={isSubmitting}>
                                {isSubmitting ? 'Posting...' : 'Post Discussion'}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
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
                            {isLoading && (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center">Loading topics...</TableCell>
                                </TableRow>
                            )}
                            {!isLoading && forumTopics?.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center">No discussions yet. Be the first to start one!</TableCell>
                                </TableRow>
                            )}
                            {forumTopics?.map((topic) => (
                                <TableRow key={topic.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-4">
                                            <div>
                                                <Link href={`/forum/${topic.id}`} className="font-medium hover:underline">{topic.title}</Link>
                                                <div className="text-sm text-muted-foreground">by {topic.authorName}</div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden sm:table-cell text-center">
                                        <Badge variant="outline">{topic.category}</Badge>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell text-center font-medium">{topic.replies}</TableCell>
                                    <TableCell className="text-right text-muted-foreground">
                                        {topic.timestamp ? formatDistanceToNow(new Date(topic.timestamp.seconds * 1000), { addSuffix: true }) : 'Just now'}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
