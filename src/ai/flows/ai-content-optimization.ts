'use server';
/**
 * @fileOverview An AI agent for optimizing social media content.
 *
 * - optimizeSocialMediaContent - A function that optimizes social media content.
 * - AIContentOptimizationInput - The input type for the optimizeSocialMediaContent function.
 * - AIContentOptimizationOutput - The return type for the optimizeSocialMediaContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIContentOptimizationInputSchema = z.object({
  content: z.string().describe('The social media post content to be optimized.'),
  platform: z.enum(['facebook', 'instagram', 'twitter', 'linkedin', 'tiktok', 'youtube']).describe('The target social media platform for the content.').optional(),
});
export type AIContentOptimizationInput = z.infer<typeof AIContentOptimizationInputSchema>;

const AIContentOptimizationOutputSchema = z.object({
  optimizedHeadline: z.string().describe('An optimized headline for the social media post.'),
  suggestedHashtags: z.array(z.string()).describe('A list of relevant hashtags to maximize reach.'),
  idealPostingTimes: z.array(z.string()).describe('Suggested ideal posting times to maximize engagement (e.g., "Monday 10 AM PST", "Tuesday 2 PM PST").'),
  engagementPrediction: z.string().describe('A brief prediction of potential engagement for the optimized content.'),
});
export type AIContentOptimizationOutput = z.infer<typeof AIContentOptimizationOutputSchema>;

export async function optimizeSocialMediaContent(input: AIContentOptimizationInput): Promise<AIContentOptimizationOutput> {
  return aiContentOptimizationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiContentOptimizationPrompt',
  input: {schema: AIContentOptimizationInputSchema},
  output: {schema: AIContentOptimizationOutputSchema},
  prompt: `You are an expert social media strategist and content optimizer. Your goal is to help a social media content creator maximize their reach and engagement.

Analyze the provided content and suggest an optimized headline, relevant hashtags, and ideal posting times. If a platform is specified, tailor your suggestions to that platform's best practices.

Input Content: {{{content}}}
{{#if platform}}Target Platform: {{{platform}}}{{/if}}

Provide the output in the specified JSON format.`,
});

const aiContentOptimizationFlow = ai.defineFlow(
  {
    name: 'aiContentOptimizationFlow',
    inputSchema: AIContentOptimizationInputSchema,
    outputSchema: AIContentOptimizationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
