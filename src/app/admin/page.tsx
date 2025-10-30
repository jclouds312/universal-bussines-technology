'use client';
import {
  addPortfolioItem,
  deletePortfolioItem,
  getPortfolioItems,
} from '@/lib/portfolio';
import { useFirestore, useUser } from '@/firebase';
import { useEffect, useState } from 'react';
import { type PortfolioItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const router = useRouter();

  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [newItem, setNewItem] = useState<Omit<PortfolioItem, 'id'>>({
    title: '',
    description: '',
    url: '',
    imageUrl: '',
    imageHint: '',
    category: 'Web Comercial',
  });

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
    if (db) {
      const unsubscribe = getPortfolioItems(db, setPortfolioItems);
      return () => unsubscribe();
    }
  }, [user, isUserLoading, router, db]);

  const handleAddItem = async () => {
    if (db && user) {
      await addPortfolioItem(db, newItem);
      setNewItem({
        title: '',
        description: '',
        url: '',
        imageUrl: '',
        imageHint: '',
        category: 'Web Comercial',
      });
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (db) {
      await deletePortfolioItem(db, id);
    }
  };

  if (isUserLoading || !user) {
    return <p>Loading...</p>;
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <h1 className="text-3xl font-bold mb-8 font-headline">Admin Panel</h1>
      <div className="grid gap-12">
        <div>
          <Card className="glassmorphism neon-border-card">
            <CardHeader>
              <CardTitle>Add New Portfolio Item</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={newItem.title}
                  onChange={(e) =>
                    setNewItem({ ...newItem, title: e.target.value })
                  }
                  placeholder="Project Title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Input
                  id="description"
                  value={newItem.description}
                  onChange={(e) =>
                    setNewItem({ ...newItem, description: e.target.value })
                  }
                  placeholder="A short description of the project."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="url">Project URL</Label>
                <Input
                  id="url"
                  value={newItem.url}
                  onChange={(e) =>
                    setNewItem({ ...newItem, url: e.target.value })
                  }
                  placeholder="https://example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="imageUrl">Image URL</Label>
                <Input
                  id="imageUrl"
                  value={newItem.imageUrl}
                  onChange={(e) =>
                    setNewItem({ ...newItem, imageUrl: e.target.value })
                  }
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="imageHint">Image Hint</Label>
                <Input
                  id="imageHint"
                  value={newItem.imageHint}
                  onChange={(e) =>
                    setNewItem({ ...newItem, imageHint: e.target.value })
                  }
                  placeholder="e.g., 'e-commerce' or 'mobile app'"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select
                  value={newItem.category}
                  onValueChange={(value: PortfolioItem['category']) =>
                    setNewItem({ ...newItem, category: value })
                  }
                >
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tienda Online">Tienda Online</SelectItem>
                    <SelectItem value="Web Comercial">Web Comercial</SelectItem>
                    <SelectItem value="App Móvil">App Móvil</SelectItem>
                    <SelectItem value="Dashboard">Dashboard</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleAddItem}>Add Item</Button>
            </CardFooter>
          </Card>
        </div>
        <div>
          <Card className="glassmorphism neon-border-card">
            <CardHeader>
              <CardTitle>Manage Portfolio</CardTitle>
              <CardDescription>
                View and delete existing portfolio items.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {portfolioItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.title}</TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>
                        <Button
                          variant="destructive"
                          size="icon"
                          onClick={() => handleDeleteItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
