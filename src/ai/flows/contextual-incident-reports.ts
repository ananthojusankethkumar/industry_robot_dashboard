'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating contextual incident reports.
 *
 * - contextualIncidentReports - A function that generates a natural language summary of detected incidents
 *   from sensor and vision data, including suggested next steps.
 * - ContextualIncidentReportsInput - The input type for the contextualIncidentReports function.
 * - ContextualIncidentReportsOutput - The return type for the contextualIncidentReports function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextualIncidentReportsInputSchema = z.object({
  temperature: z.number().describe('Current temperature in Celsius.'),
  humidity: z.number().describe('Current humidity in percentage.'),
  gasAlert: z.boolean().describe('True if gas/smoke is detected, false otherwise.'),
  obstacleDistance: z.number().describe('Distance to the nearest obstacle in centimeters.'),
  alertImageUrl: z
    .string()
    .describe(
      "A URL to an image or a data URI representing the robot's camera feed or an alert image. Must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'. If no image is available, provide an empty string."
    ),
  fireDetected: z.boolean().describe('True if fire is detected, false otherwise.'),
  personDetected: z.boolean().describe('True if a human is detected, false otherwise.'),
});
export type ContextualIncidentReportsInput = z.infer<
  typeof ContextualIncidentReportsInputSchema
>;

const ContextualIncidentReportsOutputSchema = z.object({
  summary: z.string().describe('A clear, natural language summary of the detected incident.'),
  suggestedActions: z
    .array(z.string())
    .describe('A list of suggested next steps or actions to respond to the incident.'),
});
export type ContextualIncidentReportsOutput = z.infer<
  typeof ContextualIncidentReportsOutputSchema
>;

export async function contextualIncidentReports(
  input: ContextualIncidentReportsInput
): Promise<ContextualIncidentReportsOutput> {
  return contextualIncidentReportsFlow(input);
}

const contextualIncidentReportsPrompt = ai.definePrompt({
  name: 'contextualIncidentReportsPrompt',
  input: {schema: ContextualIncidentReportsInputSchema},
  output: {schema: ContextualIncidentReportsOutputSchema},
  prompt: `You are an AI assistant for a factory supervisor, responsible for monitoring an industrial environment using an autonomous robot. Your task is to analyze real-time sensor and vision data to identify incidents, summarize them clearly, and suggest immediate, actionable next steps.

Analyze the following data:

Temperature: {{{temperature}}}°C
Humidity: {{{humidity}}}%
Gas/Smoke Alert: {{#if gasAlert}}HAZARD DETECTED{{else}}Safe{{/if}}
Proximity to Obstacle: {{{obstacleDistance}}} cm
Fire Detection: {{#if fireDetected}}YES{{else}}NO{{/if}}
Human Tracking: {{#if personDetected}}PERSON DETECTED{{else}}NO PERSON DETECTED{{/if}}

{{#if alertImageUrl}}Visual Evidence:
{{media url=alertImageUrl}}
{{/if}}

Based on this information, provide a concise incident summary and a list of suggested actions. Prioritize safety and operational continuity.

If the gasAlert is HAZARD DETECTED, or fireDetected is YES, treat this as a critical incident requiring immediate attention.`,
});

const contextualIncidentReportsFlow = ai.defineFlow(
  {
    name: 'contextualIncidentReportsFlow',
    inputSchema: ContextualIncidentReportsInputSchema,
    outputSchema: ContextualIncidentReportsOutputSchema,
  },
  async input => {
    const {output} = await contextualIncidentReportsPrompt(input);
    return output!;
  }
);
