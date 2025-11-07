'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { Camera } from 'lucide-react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';

type UserProfile = {
  firstName: string;
  lastName: string;
  email: string;
};

export default function ProfilePage() {
  const { toast } = useToast();
  const { user } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const fetchProfile = async () => {
        setIsLoading(true);
        const userRef = doc(firestore, 'users', user.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
          const data = docSnap.data() as UserProfile;
          setProfile(data);
          setDisplayName(`${data.firstName} ${data.lastName}`);
        } else {
            // If firestore doc doesn't exist, use auth data
            setDisplayName(user.displayName || '');
            setProfile({
                firstName: user.displayName?.split(' ')[0] || '',
                lastName: user.displayName?.split(' ').slice(1).join(' ') || '',
                email: user.email || '',
            })
        }
        setIsLoading(false);
      };
      fetchProfile();
    }
  }, [user, firestore]);

  const handleSave = async () => {
    if (!user || !profile) return;
    
    setIsEditing(false);
    setIsLoading(true);
    
    const [firstName, ...lastName] = displayName.split(' ');
    const newProfileData: UserProfile = {
        ...profile,
        firstName: firstName || '',
        lastName: lastName.join(' '),
    };
    
    try {
        // Update Firestore
        const userRef = doc(firestore, 'users', user.uid);
        await setDoc(userRef, newProfileData, { merge: true });

        // Update Auth display name
        if(auth.currentUser){
            await updateProfile(auth.currentUser, { displayName });
        }
        
        setProfile(newProfileData);
        
        toast({
            title: 'Profile Updated',
            description: 'Your changes have been saved.',
        });
    } catch(error: any) {
        toast({
            variant: 'destructive',
            title: 'Update Failed',
            description: error.message,
        });
        // Revert UI changes on failure
        setDisplayName(`${profile.firstName} ${profile.lastName}`);
    } finally {
        setIsLoading(false);
    }
  };

  if (isLoading || !user) {
      return (
          <div className="flex justify-center items-start py-8 px-4">
              <Card className="w-full max-w-2xl animate-pulse">
                <CardHeader><div className="h-8 bg-muted rounded w-1/3"></div><div className="h-4 bg-muted rounded w-1/2 mt-2"></div></CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-6"><div className="h-24 w-24 rounded-full bg-muted"></div><div className="space-y-2"><div className="h-6 bg-muted rounded w-48"></div><div className="h-4 bg-muted rounded w-24"></div></div></div>
                    <div className="space-y-4"><div className="h-4 bg-muted rounded w-1/4"></div><div className="h-10 bg-muted rounded w-full"></div></div>
                </CardContent>
                <CardFooter className="border-t pt-6 flex justify-end gap-2"><div className="h-10 bg-muted rounded w-24"></div></CardFooter>
              </Card>
          </div>
      )
  }
  
  const userInitial = displayName.charAt(0) || user.email?.charAt(0) || '?';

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
                    <AvatarImage src={user.photoURL || undefined} alt={displayName} />
                    <AvatarFallback>{userInitial.toUpperCase()}</AvatarFallback>
                </Avatar>
                <Button variant="outline" size="icon" className="absolute -bottom-2 -right-2 rounded-full h-8 w-8 bg-background hover:bg-muted">
                    <Camera className="h-4 w-4" />
                    <span className="sr-only">Change Photo</span>
                </Button>
            </div>
            <div className="space-y-1">
                <h2 className="text-2xl font-bold">{displayName}</h2>
                <p className="text-muted-foreground">Student</p>
            </div>
          </div>

          <div className="space-y-4">
             <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={displayName} onChange={(e) => setDisplayName(e.target.value)} disabled={!isEditing} />
             </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" value={user.email || ''} disabled />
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
