import { tool } from "ai";
import { z } from "zod";

export const tools = {
  generateDiagram: tool({
    description:
      "生成一个完整的图表，返回 Excalidraw 元素数组。当用户要求创建、绘制或设计新图表时使用。返回所有需要的元素，包括形状、文本标签以及连接它们的箭头/线条。为每个元素指定 x、y 坐标并赋予唯一 id。",
    inputSchema: z.object({
      elements: z
        .array(
          z.object({
            id: z.string().describe("唯一标识符"),
            type: z
              .enum([
                "rectangle",
                "ellipse",
                "diamond",
                "text",
                "arrow",
                "line",
              ])
              .describe("元素类型"),
            x: z.number().describe("X 坐标"),
            y: z.number().describe("Y 坐标"),
            width: z.number().describe("宽度"),
            height: z.number().describe("高度"),
            strokeColor: z
              .string()
              .default("#1e1e1e")
              .describe("描边颜色（十六进制）"),
            backgroundColor: z
              .string()
              .default("transparent")
              .describe("填充颜色"),
            fillStyle: z
              .enum(["solid", "hachure", "cross-hatch"])
              .default("solid")
              .describe("填充样式"),
            strokeWidth: z.number().default(2).describe("描边宽度"),
            roughness: z
              .number()
              .default(1)
              .describe("粗糙度：0 整洁，1 手绘感"),
            opacity: z.number().default(100).describe("不透明度"),
            text: z.string().optional().describe("文本内容（用于文本元素）"),
            fontSize: z.number().default(20).describe("字体大小"),
            fontFamily: z
              .number()
              .default(1)
              .describe("字体：1=Virgil, 2=Helvetica, 3=Cascadia"),
            textAlign: z
              .enum(["left", "center", "right"])
              .default("center")
              .describe("文本对齐方式"),
            points: z
              .array(z.array(z.number()))
              .optional()
              .describe(
                "坐标点数组 [[x,y], ...]（用于箭头/线条元素）。每个点是一个包含两个数字的数组。",
              ),
            startBinding: z
              .object({
                elementId: z.string().describe("绑定的起始元素 id"),
                focus: z.number().describe("焦点偏移"),
                gap: z.number().describe("间隙距离"),
              })
              .optional()
              .describe("将箭头起点绑定到某个元素"),
            endBinding: z
              .object({
                elementId: z.string().describe("绑定的终点元素 id"),
                focus: z.number().describe("焦点偏移"),
                gap: z.number().describe("间隙距离"),
              })
              .optional()
              .describe("将箭头终点绑定到某个元素"),
          }),
        )
        .describe("组成图表的 Excalidraw 元素数组"),
    }),
    execute: async ({ elements }) => {
      // 直接透传，由 LLM 生成元素并返回
      return { elements };
    },
  }),

  modifyDiagram: tool({
    description:
      "根据元素 id 修改画布上已有的元素。不修改的字段请传 null。元素 id 必须来自当前画布状态。",
    inputSchema: z.object({
      elementId: z.string().describe("要修改的元素 id"),
      updates: z
        .object({
          x: z.number().nullable().describe("新的 X 坐标，或 null 表示不修改"),
          y: z.number().nullable().describe("新的 Y 坐标，或 null 表示不修改"),
          width: z.number().nullable().describe("新的宽度，或 null 表示不修改"),
          height: z
            .number()
            .nullable()
            .describe("新的高度，或 null 表示不修改"),
          text: z
            .string()
            .nullable()
            .describe("新的文本内容，或 null 表示不修改"),
          fontSize: z
            .number()
            .nullable()
            .describe("新的字体大小，或 null 表示不修改"),
          textAlign: z
            .enum(["left", "center", "right"])
            .nullable()
            .describe("新的文本对齐方式，或 null 表示不修改"),
          strokeColor: z
            .string()
            .nullable()
            .describe("新的描边颜色（十六进制），或 null 表示不修改"),
          backgroundColor: z
            .string()
            .nullable()
            .describe("新的填充颜色（十六进制），或 null 表示不修改"),
          fillStyle: z
            .enum(["solid", "hachure", "cross-hatch"])
            .nullable()
            .describe("新的填充样式，或 null 表示不修改"),
          strokeWidth: z
            .number()
            .nullable()
            .describe("新的描边宽度，或 null 表示不修改"),
          roughness: z
            .number()
            .nullable()
            .describe("新的粗糙度，或 null 表示不修改"),
          opacity: z
            .number()
            .nullable()
            .describe("新的不透明度，或 null 表示不修改"),
        })
        .describe("需要修改的字段。不希望改动的字段请设为 null。"),
    }),
    execute: async ({ elementId, updates }) => {
      // 过滤掉值为 null 的字段，避免覆盖画布上的现有值
      const filtered: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(updates)) {
        if (value !== null) filtered[key] = value;
      }
      return { elementId, updates: filtered };
    },
  }),
};
