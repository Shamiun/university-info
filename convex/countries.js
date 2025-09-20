
// convex/countries.js
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";


export const getAll = query({
  handler: async (ctx) => {
    return await ctx.db.query("countries").collect();
  },
});


export const getAllWithProgramCount = query({
  handler: async (ctx) => {
    const countries = await ctx.db.query("countries").collect();
    const programs = await ctx.db.query("programs").collect();

    return Promise.all(
      countries.map(async (country) => {
        const imageUrl = await ctx.storage.getUrl(country.storageId);
        const programCount = programs.filter(p => p.countryId === country._id).length;
        return {
          ...country,
          imageUrl,
          programCount,
        };
      })
    );
  },
});

export const addCountry = mutation({
  args: {
    name: v.string(),
    storageId: v.id("_storage"),
    description: v.string(),
    universityCount: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("countries", args);
  },
});

export const deleteCountry = mutation({
    args: { id: v.id("countries"), storageId: v.id("_storage") },
    handler: async (ctx, args) => {
        await ctx.storage.delete(args.storageId);
        await ctx.db.delete(args.id);
    },
});

// Your existing getAll query
// export const getAll = query({ /* ... */ });