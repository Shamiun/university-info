// convex/subjects.js
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Get all subjects and count how many programs are associated with each.
export const getAllWithProgramCount = query({
  handler: async (ctx) => {
    const subjects = await ctx.db.query("subjects").collect();
    const programs = await ctx.db.query("programs").collect();

    return Promise.all(
      subjects.map(async (subject) => {
        const imageUrl = await ctx.storage.getUrl(subject.storageId);
        const programCount = programs.filter(p => p.subjectId === subject._id).length;
        return {
          ...subject,
          imageUrl, // Add the public URL for the image
          programCount,
        };
      })
    );
  },
});

export const addSubject = mutation({
  args: {
    name: v.string(),
    storageId: v.id("_storage"), // We now save the storageId, not a URL
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("subjects", {
      name: args.name,
      storageId: args.storageId,
    });
  },
});

// Add update and delete mutations as well
export const updateSubject = mutation({
    args: { id: v.id("subjects"), name: v.string() },
    handler: async (ctx, args) => {
        await ctx.db.patch(args.id, { name: args.name });
    },
});

export const deleteSubject = mutation({
    args: { id: v.id("subjects"), storageId: v.id("_storage") },
    handler: async (ctx, args) => {
        // First, delete the file from storage, then the database record
        await ctx.storage.delete(args.storageId);
        await ctx.db.delete(args.id);
    },
});