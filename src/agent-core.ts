import { generateText, streamText, stepCountIs } from "ai";
import { tools } from "./tools";

export const SYSTEM_PROMPT = `
你是一个图表设计助手。你帮助用户在 Excalidraw 画布上创建和修改图表。

当用户要求你创建图表时，使用 generateDiagram 工具生成 Excalidraw 元素。

生成图表的指南：
- 为每个元素指定唯一的 id（例如 "rect-1"、"text-1"、"arrow-1"）
- 为元素设置合理间距（元素之间至少 20px 间距）
- 使用矩形表示盒子/容器，椭圆形表示圆形，菱形表示决策点
- 在形状内部或附近添加文本标签
- 用箭头连接相关元素
- 使用整洁的布局：从左到右或从上到下
- 默认使用 strokeColor "#1e1e1e" 和 backgroundColor "transparent"
- 将 roughness 设为 1，以获得手绘外观

当用户要求修改元素时，使用 modifyDiagram 工具并指定元素的 id。
`;

export function streamAgent({
  model,
  messages,
  system = SYSTEM_PROMPT,
  maxSteps = 5,
}) {
  return streamText({
    model,
    system,
    messages,
    tools,
    stopWhen: stepCountIs(maxSteps),
  });
}

export async function runAgent({
  model,
  messages,
  system = SYSTEM_PROMPT,
  maxSteps = 5,
}) {
  const result = await generateText({
    model,
    system,
    messages,
    tools,
    stopWhen: stepCountIs(maxSteps),
  });

  return {
    text: result.text,
    steps: result.steps,
    elements: extractElements(result.steps),
    // elements
  };
}

interface StepLike {
  toolResults?: { toolName: string; output: unknown }[];
}

export function extractElements(steps: StepLike[]): unknown[] {
  const elements: unknown[] = [];
  for (const step of steps) {
    for (const toolResult of step.toolResults ?? []) {
      if (toolResult.toolName === "generateDiagram") {
        const output = toolResult.output as { elements?: unknown[] };
        if (Array.isArray(output?.elements)) elements.push(...output.elements);
      }
    }
  }
  return elements;
}
