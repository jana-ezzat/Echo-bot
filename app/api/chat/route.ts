import { createGroq } from "@ai-sdk/groq";
import { streamText } from "ai";

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  const convertedMessages = messages.map((msg: any) => ({
    role: msg.role,
    content: msg.parts
      ? msg.parts.map((p: any) => p.text).join("")
      : msg.content,
  }));

  const result = await streamText({
    model: groq("llama-3.3-70b-versatile"),
    messages: convertedMessages,
  });

  return result.toUIMessageStreamResponse();
}
