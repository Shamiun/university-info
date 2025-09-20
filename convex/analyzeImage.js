import { v } from "convex/values";
import { action } from "./_generated/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export const analyzeImage = action({
  args: {
    imageData: v.string(), // Base64 image data
    mimeType: v.string(),
    prompt: v.string(),
  },
  handler: async (_, args) => {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });
    
    const result = await model.generateContent([
      args.prompt,
      {
        inlineData: {
          data: args.imageData,
          mimeType: args.mimeType,
        },
      },
    ]);

    return result.response.text();
  },
});