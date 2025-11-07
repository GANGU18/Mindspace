'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { users } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Camera } from 'lucide-react';

export default function ProfilePage() {
  const { toast } = useToast();
  const [user, setUser] = useState(users.currentUser);
  const [isEditing, setIsEditing] = useState(false);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, name: e.target.value });
  };

  const handleSave = () => {
    // In a real app, you'd save this to a backend.
    // For now, we just update the local state.
    users.currentUser = user; 
    setIsEditing(false);
    toast({
      title: 'Profile Updated',
      description: 'Your changes have been saved.',
    });
  };

  return (
    <div className="flex justify-center items-start py-8 px-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">My Profile</CardTitle>
          <CardDescription>View and edit your personal information.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-6">
            <div className="relative">
                <Avatar className="h-24 w-24">
                    <AvatarImage src={user.avatarUrl} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <Button variant="outline" size="icon" className="absolute -bottom-2 -right-2 rounded-full h-8 w-8 bg-background hover:bg-muted">
                    <Camera className="h-4 w-4" />
                    <span className="sr-only">Change Photo</span>
                </Button>
            </div>
            <div className="space-y-1">
                <h2 className="text-2xl font-bold">{user.name}</h2>
                <p className="text-muted-foreground">Student</p>
            </div>
          </div>

          <div className="space-y-4">
             <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={user.name} onChange={handleNameChange} disabled={!isEditing} />
             </div>
          </div>

        </CardContent>
        <CardFooter className="border-t pt-6 flex justify-end gap-2">
            {isEditing ? (
                <>
                    <Button variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Button>
                    <Button onClick={handleSave}>Save Changes</Button>
                </>
            ) : (
                <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
            )}
        </CardFooter>
      </Card>
    </div>
  );
}
