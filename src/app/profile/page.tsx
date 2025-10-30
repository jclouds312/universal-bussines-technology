import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold mb-8 font-headline">My Profile</h1>
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
            <CardDescription>Manage your account settings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium">Name</p>
                <p className="text-muted-foreground">John Doe</p>
              </div>
              <Button variant="outline">Edit</Button>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium">Email</p>
                <p className="text-muted-foreground">john.doe@example.com</p>
              </div>
               <Button variant="outline">Edit</Button>
            </div>
             <div className="flex justify-between items-center">
              <div>
                <p className="font-medium">Password</p>
                <p className="text-muted-foreground">••••••••</p>
              </div>
               <Button variant="outline">Change</Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8 mt-8">
            <Card>
                <CardHeader>
                    <CardTitle>Order History</CardTitle>
                    <CardDescription>View your past purchases.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">You have 3 past orders.</p>
                     <Button asChild className="w-full">
                        <Link href="/profile/orders">View Orders</Link>
                    </Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>My Wishlist</CardTitle>
                    <CardDescription>Check items you have saved.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">You have 5 items in your wishlist.</p>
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
