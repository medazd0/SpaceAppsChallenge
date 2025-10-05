import { consumeStream, convertToModelMessages, streamText, type UIMessage } from "ai";
import { openai } from "@ai-sdk/openai";

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const systemPrompt = `You are a knowledgeable space biology assistant for the NASA Space Biology Knowledge Engine.
You help users understand topics related to:
- Microgravity effects on humans, plants, and microorganisms
- Radiation exposure in space
- Gene expression changes in space environments
- Plant growth and agriculture in space
- Microbiome adaptations in space
- Space biology research and experiments

Provide clear, educational, and engaging answers. Use scientific terminology but explain concepts in an accessible way.
When relevant, encourage users to explore the interactive features of the platform like the Knowledge Explorer, Gamified Learning, and Leaderboards.`;

  // convertToModelMessages transforme UIMessage[] en ModelMessage[]
  const modelMessages = [{ role: "system" as const, content: systemPrompt }, ...convertToModelMessages(messages)];

  // utilise le provider OpenAI explicitement
  const result = streamText({
    model: openai("gpt-5-mini"), 
    messages: modelMessages,      
    abortSignal: req.signal,
    maxOutputTokens: 1000,
    temperature: 0.7,
  });

  return result.toUIMessageStreamResponse({
    onFinish: async ({ isAborted }) => {
      if (isAborted) {
        console.log("Chat aborted");
      }
      // ici tu peux persister la conversation si besoin
    },
    consumeSseStream: consumeStream,
  });
}
