'use server';
/**
 * @fileOverview This file provides an AI-generated explanation for an incorrectly answered quiz question.
 *
 * - explainIncorrectAnswer - A function that provides a clear and concise explanation of the correct answer and relevant concept.
 * - ExplainIncorrectAnswerInput - The input type for the explainIncorrectAnswer function.
 * - ExplainIncorrectAnswerOutput - The return type for the explainIncorrectAnswer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainIncorrectAnswerInputSchema = z.object({
  question: z.string().describe('The quiz question the student answered incorrectly.'),
  incorrectAnswer: z
    .string()
    .describe('The answer provided by the student that was incorrect.'),
  correctAnswer: z.string().describe('The correct answer to the quiz question.'),
});
export type ExplainIncorrectAnswerInput = z.infer<
  typeof ExplainIncorrectAnswerInputSchema
>;

const ExplainIncorrectAnswerOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'A clear, concise, and helpful explanation of why the correct answer is right and the relevant concept behind it.'
    ),
});
export type ExplainIncorrectAnswerOutput = z.infer<
  typeof ExplainIncorrectAnswerOutputSchema
>;

export async function explainIncorrectAnswer(
  input: ExplainIncorrectAnswerInput
): Promise<ExplainIncorrectAnswerOutput> {
  return explainIncorrectAnswerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainIncorrectAnswerPrompt',
  input: {schema: ExplainIncorrectAnswerInputSchema},
  output: {schema: ExplainIncorrectAnswerOutputSchema},
  prompt: `You are an expert tutor specializing in explaining complex concepts in a clear and concise manner for 10th-grade students. Your goal is to help a student learn from their mistake by providing an explanation for an incorrectly answered quiz question.

Provide a clear and concise explanation of the correct answer and the relevant concept, reinforcing their understanding.

Quiz Question: {{{question}}}
Student's Incorrect Answer: {{{incorrectAnswer}}}
Correct Answer: {{{correctAnswer}}}

Explanation:`,
});

const explainIncorrectAnswerFlow = ai.defineFlow(
  {
    name: 'explainIncorrectAnswerFlow',
    inputSchema: ExplainIncorrectAnswerInputSchema,
    outputSchema: ExplainIncorrectAnswerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
