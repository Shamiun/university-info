// // convex/files.js
// import { mutation } from "./_generated/server";

// // This function generates a short-lived URL for the client to upload a file to.
// export const generateUploadUrl = mutation(async (ctx) => {
//   return await ctx.storage.generateUploadUrl();
// });

import { mutation } from './_generated/server';

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});