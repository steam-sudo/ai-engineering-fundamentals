import MarkdownRenderer from "./MarkdownRenderer";
import type { Message } from "./types";

import { type UIMessage } from "ai";
import ToolStatus from "../streaming/ToolStatus";
import "../streaming/streaming.css";
interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  return (
    <div className={`message-bubble ${message.role}`}>
      <div className="message-role">
        {message.role === "user" ? "You" : "Assistant"}
      </div>
      <div className="message-content">
        {message.parts?.map((part, index) => {
          if (part.type === "text") {
            if (message.role === "assistant") {
              return <MarkdownRenderer key={index} content={part.text} />;
            }
            return <p key={index}>{part.text}</p>;
          }
          if (part.type?.startsWith("tool-")) {
            const toolName = part.type.replace("tool-", "");
            const toolPart = part as { state?: string };
            const status =
              toolPart.state === "output-available"
                ? "complete"
                : toolPart.state === "output-error"
                  ? "error"
                  : "running";

            return <ToolStatus key={index} name={toolName} status={status} />;
          }

          return null;
        })}
      </div>
    </div>
  );
}
