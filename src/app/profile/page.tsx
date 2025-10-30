'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useAuth, useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const handleSignOut = () => {
    if (auth) {
      auth.signOut();
    }
  };

  if (isUserLoading || !user) {
    return <p>Loading...</p>;
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold mb-8 font-headline">My Profile</h1>
        <Card className="glassmorphism neon-border-card">
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
            <CardDescription>Manage your account settings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium">Name</p>
                <p className="text-muted-foreground">
                  {user.displayName || 'Not set'}
                </p>
              </div>
              <Button variant="outline">Edit</Button>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium">Email</p>
                <p className="text-muted-foreground">{user.email}</p>
              </div>
            </div>
             <div className="flex justify-between items-center mt-6">
                <Button variant="destructive" onClick={handleSignOut}>Sign Out</Button>
             </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8 mt-8">
          <Card className="glassmorphism neon-border-card">
            <CardHeader>
              <CardTitle>Order History</CardTitle>
              <CardDescription>View your past purchases.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                You have no past orders.
              </p>
              <Button asChild className="w-full">
                <Link href="/profile/orders">View Orders</Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="glassmorphism neon-border-card">
            <CardHeader>
              <CardTitle>My Wishlist</CardTitle>
              <CardDescription>Check items you have saved.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Your wishlist is empty.
              </p>
              <Button asChild className="w-full">
                <Link href="/wishlist">View Wishlist</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
