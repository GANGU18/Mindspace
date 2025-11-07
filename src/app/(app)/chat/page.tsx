'use client';

import { useState, useRef, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { triageSupportRequest, type TriageSupportRequestOutput } from '@/ai/flows/triage-support-requests';
import { BrainCircuit, Send } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/firebase';

type Message = {
  sender: 'user' | 'ai';
  text?: string;
  content?: TriageSupportRequestOutput;
};

export default function ChatPage() {
  const { user } = useUser();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (user && messages.length === 0) {
      setMessages([
        { sender: 'ai', text: `Hello ${user.displayName || 'there'}, I'm your AI support assistant. How are you feeling today? You can tell me anything that's on your mind.` }
      ]);
    }
  }, [user, messages.length]);

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() === '') return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      const aiResponse = await triageSupportRequest({ requestText: currentInput });
      const aiMessage: Message = { sender: 'ai', content: aiResponse };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('AI error:', error);
      const errorMessage: Message = { sender: 'ai', text: 'I am having trouble connecting right now. Please try again later.' };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const userInitial = user?.displayName ? user.displayName.charAt(0) : (user?.email ? user.email.charAt(0) : '?');

  return (
    <div className="h-[calc(100vh-8rem)]">
      <Card className="w-full h-full flex flex-col">
        <CardHeader className="flex flex-row items-center gap-4 border-b">
          <Avatar>
            <AvatarFallback className="bg-transparent"><BrainCircuit className="text-primary"/></AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="font-headline">AI Support Chat</CardTitle>
            <p className="text-sm text-muted-foreground">Your confidential space to talk</p>
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden p-0">
          <ScrollArea className="h-full" ref={scrollAreaRef}>
            <div className="space-y-6 p-6">
              {messages.map((message, index) => (
                <div key={index} className={`flex items-start gap-4 ${message.sender === 'user' ? 'justify-end' : ''}`}>
                  {message.sender === 'ai' && (
                    <Avatar className="h-9 w-9 border">
                      <AvatarFallback className="bg-transparent"><BrainCircuit className="text-primary"/></AvatarFallback>
                    </Avatar>
                  )}
                  <div className={`rounded-lg p-3 max-w-[80%] shadow-sm ${message.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    {message.text && <p className="text-sm">{message.text}</p>}
                    {message.content && (
                      <div className="space-y-3 text-sm">
                        {message.content.needsReferral ? (
                          <>
                            <p className="font-semibold">It sounds like you're going through a lot. It might be best to speak with a professional.</p>
                            <p>{message.content.referralInformation}</p>
                            <Button asChild size="sm" className="mt-2">
                              <Link href="/booking">Book a Counselor</Link>
                            </Button>
                          </>
                        ) : (
                          <>
                            {message.content.copingStrategies && <div><h4 className="font-semibold mb-1">Here are some coping strategies that might help:</h4><p className="whitespace-pre-wrap">{message.content.copingStrategies}</p></div>}
                            {message.content.relevantResources && <div><h4 className="font-semibold mt-2 mb-1">You might also find these resources useful:</h4><p className="whitespace-pre-wrap">{message.content.relevantResources}</p></div>}
                          </>
                        )}
                      </div>
                    )}
                  </div>
                  {message.sender === 'user' && user && (
                     <Avatar className="h-9 w-9 border">
                        <AvatarImage src={user.photoURL || undefined} alt={user.displayName || ''} />
                        <AvatarFallback>{userInitial}</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                 <div className="flex items-start gap-4">
                    <Avatar className="h-9 w-9 border">
                      <AvatarFallback className="bg-transparent"><BrainCircuit className="text-primary"/></AvatarFallback>
                    </Avatar>
                    <div className="rounded-lg p-3 bg-muted shadow-sm">
                        <div className="flex items-center space-x-2">
                           <div className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                           <div className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                           <div className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse"></div>
                        </div>
                    </div>
                 </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="border-t pt-6">
          <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex w-full items-center space-x-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              disabled={isLoading}
              autoFocus
            />
            <Button type="submit" disabled={isLoading || input.trim() === ''}>
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
