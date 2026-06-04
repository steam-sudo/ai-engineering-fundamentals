import {z} from "zod";
import { tool } from "ai";

export const removeElements = tool({
    description: `Remove elemnents from the canvas by id. Call queryCanvas first if you don't know the id`,
    inputSchema: z.object({
        ids: z.array(z.string())
    })
})