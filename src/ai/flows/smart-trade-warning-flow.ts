'use server';
/**
 * @fileOverview Provides a GenAI-powered smart warning tool that analyzes trade patterns
 * and reason tags to offer contextual insights and warnings to traders.
 *
 * - getSmartTradeWarning - A function that analyzes trade data and generates warnings or insights.
 * - SmartTradeWarningInput - The input type for the getSmartTradeWarning function.
 * - SmartTradeWarningOutput - The return type for the getSmartTradeWarning function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TradeSchema = z.object({
  date: z.string().datetime().describe('The date and time of the trade in ISO format.'),
  instrument: z.string().describe('The trading instrument (e.g., AAPL, EUR/USD).'),
  result: z.enum(['profit', 'loss', 'breakeven']).describe('The outcome of the trade.'),
  amount: z.number().optional().describe('The profit or loss amount for the trade, if applicable.'),
  tags: z.array(z.string()).describe('A list of quick reason tags for the trade (e.g., FOMO, revenge trading, proper setup).'),
  notes: z.string().optional().describe('Any additional notes or observations about the trade.'),
});

const SmartTradeWarningInputSchema = z.object({
  recentTrades: z.array(TradeSchema).describe('An array of recent trade entries for analysis, up to the last 20 trades.'),
});
export type SmartTradeWarningInput = z.infer<typeof SmartTradeWarningInputSchema>;

const SmartTradeWarningOutputSchema = z.object({
  hasWarning: z.boolean().describe('True if a significant warning or actionable insight is generated, false otherwise.'),
  message: z.string().describe('The detailed warning or insight message for the trader.'),
  suggestedAction: z.string().optional().describe('An optional suggested action or recommendation for the trader based on the analysis.'),
});
export type SmartTradeWarningOutput = z.infer<typeof SmartTradeWarningOutputSchema>;

export async function getSmartTradeWarning(input: SmartTradeWarningInput): Promise<SmartTradeWarningOutput> {
  return smartTradeWarningFlow(input);
}

const smartTradeWarningPrompt = ai.definePrompt({
  name: 'smartTradeWarningPrompt',
  input: { schema: SmartTradeWarningInputSchema },
  output: { schema: SmartTradeWarningOutputSchema },
  prompt: `You are an expert trading coach and behavioral analyst. Your task is to review a series of recent trade entries and identify patterns that may indicate undisciplined trading behavior or areas for improvement.

Analyze the provided recent trades, looking for:
- Consecutive losses or a high frequency of losses.
- Frequent use of specific tags like 'FOMO', 'revenge trading', 'early entry', 'late exit'.
- Inconsistent trade results or significant swings in performance.
- Any other patterns that suggest emotional or rule-breaking trading.

Based on your analysis, provide a concise and actionable warning or insight to the trader. If no significant negative patterns are found, you can provide a positive reinforcement message or general advice.

Format your response as a JSON object, strictly following the output schema. Ensure 'hasWarning' is true if you identify any potentially harmful patterns.

Recent Trades:
{{#if recentTrades}}
  {{#each recentTrades}}
    - Date: {{{date}}}, Instrument: {{{instrument}}}, Result: {{{result}}}, Amount: {{{amount}}}, Tags: [{{#each tags}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}], Notes: {{{notes}}}
  {{/each}}
{{else}}
  No recent trades provided for analysis.
{{/if}}
`,
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_NONE' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_NONE' },
    ],
  },
});

const smartTradeWarningFlow = ai.defineFlow(
  {
    name: 'smartTradeWarningFlow',
    inputSchema: SmartTradeWarningInputSchema,
    outputSchema: SmartTradeWarningOutputSchema,
  },
  async (input) => {
    const { output } = await smartTradeWarningPrompt(input);
    return output!;
  }
);
