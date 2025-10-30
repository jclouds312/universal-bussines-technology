'use server';

import {
  recommendProducts,
  type RecommendProductsInput,
  type RecommendProductsOutput,
} from '@/ai/flows/product-recommendation';

export async function getRecommendations(
  input: RecommendProductsInput
): Promise<RecommendProductsOutput | { error: string }> {
  try {
    const result = await recommendProducts(input);
    return result;
  } catch (error) {
    console.error('Error getting recommendations:', error);
    // Return a serializable error object
    return { error: 'Failed to get recommendations. Please try again later.' };
  }
}
