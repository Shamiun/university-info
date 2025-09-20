// convex/programs.js
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";




// --- Add this new query ---
export const getLatest = query({
  handler: async (ctx) => {
    // Order by creation time in descending order and take the first 6
    const programs = await ctx.db
      .query("programs")
      .order("desc") // This sorts by creation time, newest first
      .take(6);
    return programs;
  },
});


// A helper function to create a URL-friendly slug
const generateSlug = (programName, universityName) => {
  const slug = `${programName} ${universityName}`
    .toLowerCase()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-'); // Replace multiple - with single -
  return slug;
};

// --- Add this new query to get a program by its slug ---
export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const program = await ctx.db
      .query("programs")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique(); // Use .unique() because slugs should be unique
    return program;
  },
});


// This query gets 3 other "related" programs (for now, just the latest ones, excluding the current one)
export const getRelated = query({
  args: { currentProgramId: v.optional(v.id("programs")) },
  handler: async (ctx, args) => {
    const allPrograms = await ctx.db.query("programs").order("desc").take(4);
    // Filter out the current program if its ID is provided
    if (args.currentProgramId) {
        return allPrograms.filter(p => p._id !== args.currentProgramId).slice(0, 3);
    }
    return allPrograms.slice(0, 3);
  },
});

export const addProgram = mutation({
  // Define the arguments the function will receive from your form
  args: {
    degreeLevel: v.string(),
    deliveryMode: v.string(),
    programName: v.string(),
    universityName: v.string(),
    location: v.string(),
    imageUrl: v.string(),
    tuitionFee: v.number(),
    applyBy: v.string(),
    startsOn: v.string(),
    duration: v.string(),
    worldRanking: v.optional(v.string()),
    keyHighlights: v.array(v.string()),
    overviewDescription: v.string(),
    learningOutcomes: v.array(v.string()),
    teachingMethods: v.array(v.string()),
    internationalOpportunities: v.array(v.string()),
    programAdvantages: v.array(v.string()),
    academicRequirements: v.array(v.string()),
    languageRequirements: v.object({
        ielts: v.optional(v.string()),
        toefl: v.optional(v.string()),
        other: v.optional(v.string()),
    }),
    applicationDocuments: v.array(v.string()),
    curriculum: v.string(), // Combining all curriculum fields into one for now
    costAndAid: v.object({
        livingCosts: v.number(),
        ancillaryFees: v.number(),
        healthInsurance: v.number(),
        oneTimeCosts: v.number(),
        visaCosts: v.number(),
    }),
    careerProspects: v.string(),
  },
  // The function that will run on the server
  handler: async (ctx, args) => {
    const slug = generateSlug(args.programName, args.universityName);
    // Insert the new program into the 'programs' table
    const newProgramId = await ctx.db.insert("programs", { ...args, slug });
    return newProgramId;
  },
});

// --- Add this new query to get all programs ---
export const getAll = query({
  handler: async (ctx) => {
    // Fetch all documents from the "programs" table
    return await ctx.db.query("programs").collect();
  },
});

// --- Add this new mutation to delete a program ---
export const deleteProgram = mutation({
  args: { id: v.id("programs") }, // Takes the ID of the program to delete
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

// --- Add this new query to get a single program by its ID ---
export const getById = query({
  args: { id: v.id("programs") },
  handler: async (ctx, args) => {
    const program = await ctx.db.get(args.id);
    return program;
  },
});

// --- Add this new mutation to update an existing program ---
export const updateProgram = mutation({
  args: {
    id: v.id("programs"), // The ID of the program to update
    // Include all the fields that can be updated
    degreeLevel: v.string(),
    deliveryMode: v.string(),
    programName: v.string(),
    universityName: v.string(),
    location: v.string(),
    imageUrl: v.string(),
    tuitionFee: v.number(),
    applyBy: v.string(),
    startsOn: v.string(),
    duration: v.string(),
    worldRanking: v.optional(v.string()),
    keyHighlights: v.array(v.string()),
    overviewDescription: v.string(),
    learningOutcomes: v.array(v.string()),
    teachingMethods: v.array(v.string()),
    internationalOpportunities: v.array(v.string()),
    programAdvantages: v.array(v.string()),
    academicRequirements: v.array(v.string()),
    languageRequirements: v.object({
        ielts: v.optional(v.string()),
        toefl: v.optional(v.string()),
        other: v.optional(v.string()),
    }),
    applicationDocuments: v.array(v.string()),
    curriculum: v.string(),
    costAndAid: v.object({
        livingCosts: v.number(),
        ancillaryFees: v.number(),
        healthInsurance: v.number(),
        oneTimeCosts: v.number(),
        visaCosts: v.number(),
    }),
    careerProspects: v.string(),
  },
  handler: async (ctx, args) => {
    const { id, ...rest } = args;
    const slug = generateSlug(args.programName, args.universityName);
    await ctx.db.patch(id, { ...rest, slug });
  },
});


// --- Add this new query ---
export const getForSearch = query({
  handler: async (ctx) => {
    const programs = await ctx.db.query("programs").collect();
    // We only need a few fields for the search result
    return programs.map(p => ({
        id: p._id,
        name: p.programName,
        university: p.universityName,
        imageUrl: p.imageUrl,
    }));
  },
});

// --- Add this new query ---
export const getByIds = query({
  args: { ids: v.array(v.id("programs")) },
  handler: async (ctx, args) => {
    const programs = await Promise.all(
      args.ids.map((id) => ctx.db.get(id))
    );
    // Filter out any null results in case an ID is invalid
    return programs.filter(Boolean);
  },
});