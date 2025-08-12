'use server';
/**
 * @fileOverview A chatbot AI agent.
 *
 * - chat - A function that handles the chat process.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Defines the structure for a single message in the chat history.
// It can be from either the 'user' or the 'model'.
const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

// Defines the input for the main chat flow.
// It includes the history of the conversation and the new user message.
const ChatInputSchema = z.object({
  history: z.array(ChatMessageSchema).describe('The chat history.'),
  message: z.string().describe("The user's message."),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

// Defines the output of the chat flow.
// It contains the model's response message.
const ChatOutputSchema = z.object({
  message: z.string().describe("The model's response."),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

// This is the main function that will be called from the front-end.
export async function chat(input: ChatInput): Promise<ChatOutput> {
  return chatFlow(input);
}

// Defines the Genkit flow for the chatbot.
const chatFlow = ai.defineFlow(
  {
    name: 'chatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const { history, message } = input;

    // We use the Gemini 2.0 Flash model for this chatbot.
    const llm = ai.model('googleai/gemini-2.0-flash');

    // The history needs to be mapped to the format expected by the Gemini API.
    // The Gemini API expects 'content' to be an array of parts, so we wrap the text.
    const geminiHistory = history.map(msg => ({
        role: msg.role,
        content: [{text: msg.content}],
    }));

    // We generate a response from the model, providing the conversation history
    // and the new user prompt.
    const response = await llm.generate({
      history: geminiHistory,
      prompt: message,
    });

    // We return the model's response text.
    return { message: response.text };
  }
);
