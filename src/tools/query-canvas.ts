import {z} from "zod";
import { tool } from "ai";

export const queryCanvas = tool({
    description: `Read the current contents of the canvas.
     Call this when you need to know about elements before usingh other tools like update, remove, add, etc.
      Return a summary of all the elements including things like id,position, dimensions, groupIds, etc.`,
      inputSchema: z.object({})
})