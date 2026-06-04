import { createOpenAI } from '@ai-sdk/openai';
import { createDeepSeek } from '@ai-sdk/deepseek';
import { config } from "dotenv";

config({ path: ".dev.vars" });

// 1. 创建一个自定义的 OpenAI 兼容 Provider 实例
export const customProvider = createOpenAI({
  baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1', 
  // 传入该 Provider 对应的 API Key
  apiKey: process.env.CUSTOM_PROVIDER_API_KEY, 
 
});




export const deepseekProvider = createDeepSeek(process.env.DEEPSEEK_API_KEY!);

// export const customModel = customProvider('qwen3.6-plus');

export const customModel = deepseekProvider('deepseek-v4-flash');