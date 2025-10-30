'use server';

/**
 * @fileOverview Product recommendation AI agent.
 *
 * - recommendProducts - A function that handles the product recommendation process.
 * - RecommendProductsInput - The input type for the recommendProducts function.
 * - RecommendProductsOutput - The return type for the recommendProducts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendProductsInputSchema = z.object({
  browsingHistory: z.string().describe('The user browsing history.'),
  pastPurchases: z.string().describe('The user past purchases.'),
  userProfile: z.string().describe('The user profile information.'),
});
export type RecommendProductsInput = z.infer<typeof RecommendProductsInputSchema>;

const RecommendProductsOutputSchema = z.object({
  recommendedProducts: z
    .array(z.string())
    .describe('A list of recommended products based on user data.'),
  reasoning: z.string().describe('Explanation of why the products were recommended.'),
});
export type RecommendProductsOutput = z.infer<typeof RecommendProductsOutputSchema>;

export async function recommendProducts(input: RecommendProductsInput): Promise<RecommendProductsOutput> {
  return recommendProductsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendProductsPrompt',
  input: {schema: RecommendProductsInputSchema},
  output: {schema: RecommendProductsOutputSchema},
  prompt: `You are an expert product recommendation system.

Based on the user's browsing history, past purchases, and user profile, you will recommend a list of products that the user might be interested in.

Browsing History: {{{browsingHistory}}}
Past Purchases: {{{pastPurchases}}}
User Profile: {{{userProfile}}}

Provide a short explanation of why each product was recommended in the reasoning field.

Return the recommended products as a list of product names.
`, // Added a prompt
});

const recommendProductsFlow = ai.defineFlow(
  {
    name: 'recommendProductsFlow',
    inputSchema: RecommendProductsInputSchema,
    outputSchema: RecommendProductsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
