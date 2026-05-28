import { AIChatAgent } from "@cloudflare/ai-chat";
import { streamText, convertToModelMessages, stepCountIs } from "ai";
import { deepseek } from "@ai-sdk/deepseek";
import { createDeepSeek } from "@ai-sdk/deepseek";
import { tools } from "./tools";
import { SYSTEM_PROMPT } from "./system-prompts";
interface ENV {
  DEEPSEEK_API_KEY: string;
}

export class DesignAgent extends AIChatAgent<ENV> {
  async onChatMessage() {
    const deepseek = createDeepSeek(this.env.DEEPSEEK_API_KEY);

    const result = streamText({
      model: deepseek("deepseek-v4-flash"),
      system: SYSTEM_PROMPT,
      messages: await convertToModelMessages(this.messages),
      tools,
      stopWhen: stepCountIs(5),
      providerOptions: {
        deepseek: {
          strictJsonSchema: false,
        },
      },
    });

    return result.toUIMessageStreamResponse();
  }
}
