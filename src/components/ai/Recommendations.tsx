'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Wand2 } from 'lucide-react';
import { getRecommendations } from '@/app/actions';
import type { RecommendProductsOutput } from '@/ai/flows/product-recommendation';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '../ui/separator';

const FormSchema = z.object({
  browsingHistory: z.string().min(10, 'Please provide more details.'),
  pastPurchases: z.string().min(10, 'Please provide more details.'),
  userProfile: z.string().min(10, 'Please provide more details.'),
});

type FormData = z.infer<typeof FormSchema>;

export default function Recommendations() {
  const [recommendation, setRecommendation] = useState<RecommendProductsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      browsingHistory: 'User has been looking at video editing software and productivity tools.',
      pastPurchases: 'User bought "Code-X Editor" and a subscription to "PixelPerfect Stock Photos".',
      userProfile: 'User is a freelance web developer and content creator.',
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setRecommendation(null);
    const result = await getRecommendations(data);

    if ('error' in result) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: result.error,
      });
    } else {
      setRecommendation(result);
    }
    setIsLoading(false);
  };

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
            Personalized AI Recommendations
          </h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Tell our AI about your activity, and we'll suggest products you might love.
          </p>
        </div>
        <div className="mx-auto w-full max-w-4xl">
          <Card>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardHeader>
                  <CardTitle>Tell us about you</CardTitle>
                  <CardDescription>
                    The more details you provide, the better the recommendations.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="browsingHistory"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Browsing History</FormLabel>
                          <FormControl>
                            <Textarea placeholder="e.g., Looked at design tools, productivity apps..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="pastPurchases"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Past Purchases</FormLabel>
                          <FormControl>
                            <Textarea placeholder="e.g., Bought a code editor, stock photo subscription..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="userProfile"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>User Profile</FormLabel>
                          <FormControl>
                            <Textarea placeholder="e.g., Freelance designer, student..." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                      'Generating...'
                    ) : (
                      <>
                        <Wand2 className="mr-2 h-4 w-4" /> Get Recommendations
                      </>
                    )}
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>

          {isLoading && (
            <div className="mt-8 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <p className="mt-2 text-muted-foreground">Our AI is thinking...</p>
            </div>
          )}

          {recommendation && (
            <Card className="mt-8 text-left">
              <CardHeader>
                <CardTitle>Here are your recommendations!</CardTitle>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold mb-2">Recommended Products</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    {recommendation.recommendedProducts.map((product, index) => (
                      <li key={index}>{product}</li>
                    ))}
                  </ul>
                </div>
                <div>
                    <h3 className="font-semibold mb-2">Reasoning</h3>
                    <p className="text-sm text-muted-foreground">{recommendation.reasoning}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
