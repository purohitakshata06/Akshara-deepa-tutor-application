'use server';
/**
 * @fileOverview A Genkit flow for generating personalized quizzes based on a student's weak areas.
 *
 * - generatePersonalizedQuiz - A function that handles the personalized quiz generation process.
 * - GeneratePersonalizedQuizInput - The input type for the generatePersonalizedQuiz function.
 * - GeneratePersonalizedQuizOutput - The return type for the generatePersonalizedQuiz function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuizQuestionSchema = z.object({
  questionText: z.string().describe('The text of the quiz question.'),
  options: z.array(z.string()).length(4).describe('An array of exactly four possible answer options.'),
  correctAnswer: z.string().describe('The correct answer text, which must match one of the options.'),
  explanation: z.string().describe('A brief explanation for the correct answer.'),
});

const GeneratePersonalizedQuizInputSchema = z.object({
  subject: z.string().describe('The subject for which the quiz needs to be generated (e.g., "Science", "Math").'),
  gradeLevel: z.string().describe('The student\'s grade level (e.g., "10th grade", "SSLC").'),
  weakAreas: z.array(z.string()).describe('A list of topics or chapters where the student has identified weak areas.'),
  numberOfQuestions: z.number().int().min(1).max(10).default(5).describe('The desired number of questions for the quiz, between 1 and 10.'),
});
export type GeneratePersonalizedQuizInput = z.infer<typeof GeneratePersonalizedQuizInputSchema>;

const GeneratePersonalizedQuizOutputSchema = z.object({
  quiz: z.array(QuizQuestionSchema).describe('An array of generated quiz questions.'),
});
export type GeneratePersonalizedQuizOutput = z.infer<typeof GeneratePersonalizedQuizOutputSchema>;

export async function generatePersonalizedQuiz(input: GeneratePersonalizedQuizInput): Promise<GeneratePersonalizedQuizOutput> {
  return generatePersonalizedQuizFlow(input);
}

const personalizedQuizPrompt = ai.definePrompt({
  name: 'personalizedQuizPrompt',
  input: { schema: GeneratePersonalizedQuizInputSchema },
  output: { schema: GeneratePersonalizedQuizOutputSchema },
  prompt: `You are an experienced educator creating a personalized multiple-choice quiz for a student.

The student is in {{{gradeLevel}}} studying {{{subject}}}.

They have identified the following topics as their weak areas and need practice:
{{{weakAreas}}}

Generate exactly {{{numberOfQuestions}}} multiple-choice questions that specifically target these weak areas. Each question should be challenging yet fair for a {{{gradeLevel}}} student in {{{subject}}}.

For each question, provide:
1.  The 'questionText'.
2.  An array of exactly four 'options'.
3.  The 'correctAnswer', which must be one of the provided options.
4.  A concise 'explanation' for the correct answer.

Ensure the output is a JSON object matching the following structure:

`,
});

const generatePersonalizedQuizFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedQuizFlow',
    inputSchema: GeneratePersonalizedQuizInputSchema,
    outputSchema: GeneratePersonalizedQuizOutputSchema,
  },
  async (input) => {
    const { output } = await personalizedQuizPrompt(input);
    if (!output) {
      throw new Error('Failed to generate personalized quiz.');
    }
    return output;
  }
);
