import { AIChatAgent } from "@cloudflare/ai-chat";
import { convertToModelMessages } from "ai";
import { createDeepSeek } from "@ai-sdk/deepseek";
import { streamAgent } from "./agent-core";
interface ENV {
  DEEPSEEK_API_KEY: string;
}

export class DesignAgent extends AIChatAgent<ENV> {
  async onChatMessage() {
    const deepseek = createDeepSeek(this.env.DEEPSEEK_API_KEY);

    const result = streamAgent({
      model: deepseek("deepseek-v4-flash"),
      messages: await convertToModelMessages(this.messages),
    });

    return result.toUIMessageStreamResponse();
  }
}
