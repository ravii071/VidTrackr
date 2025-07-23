'use server';

/**
 * @fileOverview Summarizes the performance of an influencer campaign.
 *
 * - campaignPerformanceSummary - A function that generates a performance summary of an influencer campaign.
 * - CampaignPerformanceSummaryInput - The input type for the campaignPerformanceSummary function.
 * - CampaignPerformanceSummaryOutput - The return type for the campaignPerformanceSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CampaignPerformanceSummaryInputSchema = z.object({
  campaignName: z.string().describe('The name of the campaign.'),
  startDate: z.string().describe('The start date of the campaign (YYYY-MM-DD).'),
  endDate: z.string().describe('The end date of the campaign (YYYY-MM-DD).'),
  influencers: z.array(
    z.object({
      platform: z.string().describe('The social media platform used by the influencer.'),
      contentLink: z.string().describe('The link to the influencer’s content.'),
      views: z.number().describe('The number of views on the content.'),
      likes: z.number().describe('The number of likes on the content.'),
      comments: z.number().describe('The number of comments on the content.'),
    })
  ).describe('An array of influencers and their performance data.'),
  campaignGoals: z.string().optional().describe('The goals for the campaign, if any.')
});
export type CampaignPerformanceSummaryInput = z.infer<typeof CampaignPerformanceSummaryInputSchema>;

const CampaignPerformanceSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the campaign performance, including key highlights and lowlights.'),
});
export type CampaignPerformanceSummaryOutput = z.infer<typeof CampaignPerformanceSummaryOutputSchema>;

export async function campaignPerformanceSummary(input: CampaignPerformanceSummaryInput): Promise<CampaignPerformanceSummaryOutput> {
  return campaignPerformanceSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'campaignPerformanceSummaryPrompt',
  input: {schema: CampaignPerformanceSummaryInputSchema},
  output: {schema: CampaignPerformanceSummaryOutputSchema},
  prompt: `You are an expert marketing analyst. You will be provided with data from an influencer campaign, including the campaign name, start and end dates, the goals of the campaign if any, and data about each influencer involved, including their platform, content link, and engagement metrics.

  Your task is to generate a concise summary of the campaign's performance, highlighting key successes and areas for improvement. Be sure to mention overall performance, and also any notable high or low performing influencers.

  Campaign Name: {{{campaignName}}}
  Start Date: {{{startDate}}}
  End Date: {{{endDate}}}
  Campaign Goals: {{#if campaignGoals}}{{{campaignGoals}}}{{else}}No specific goals were defined for this campaign.{{/if}}

  Influencer Data:
  {{#each influencers}}
  Platform: {{{platform}}}, Content Link: {{{contentLink}}}, Views: {{{views}}}, Likes: {{{likes}}}, Comments: {{{comments}}}
  {{/each}}
  `,
});

const campaignPerformanceSummaryFlow = ai.defineFlow(
  {
    name: 'campaignPerformanceSummaryFlow',
    inputSchema: CampaignPerformanceSummaryInputSchema,
    outputSchema: CampaignPerformanceSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
