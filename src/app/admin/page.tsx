'use client';
import {
  addPortfolioItem,
  deletePortfolioItem,
  getPortfolioItems,
} from '@/lib/portfolio';
import { useAuth, useFirestore, useUser } from '@/firebase';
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

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const auth = useAuth();
  const router = useRouter();

  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>([]);
  const [newItem, setNewItem] = useState({
    title: '',
    description: '',
    url: '',
    imageUrl: '',
    imageHint: '',
    category: 'Web Comercial' as PortfolioItem['category'],
  });

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
    if (db) {
      getPortfolioItems(db).then(setPortfolioItems);
    }
  }, [user, isUserLoading, router, db]);

  const handleAddItem = async () => {
    if (db) {
      await addPortfolioItem(db, newItem);
      const items = await getPortfolioItems(db);
      setPortfolioItems(items);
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
      const items = await getPortfolioItems(db);
      setPortfolioItems(items);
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
          <Card>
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
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="url">URL</Label>
                <Input
                  id="url"
                  value={newItem.url}
                  onChange={(e) =>
                    setNewItem({ ...newItem, url: e.target.value })
                  }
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
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  value={newItem.category}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      category: e.target.value as PortfolioItem['category'],
                    })
                  }
                  className="w-full p-2 border rounded-md"
                >
                  <option>Tienda Online</option>
                  <option>Web Comercial</option>
                  <option>App Móvil</option>
                  <option>Dashboard</option>
                </select>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleAddItem}>Add Item</Button>
            </CardFooter>
          </Card>
        </div>
        <div>
          <Card>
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
                    <TableHead>Description</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {portfolioItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.title}</TableCell>
                      <TableCell>{item.description}</TableCell>
                      <TableCell>
                        <Button
                          variant="destructive"
                          size="icon"
                          onClick={() => handleDeleteItem(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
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
