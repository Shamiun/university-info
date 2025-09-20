// convex/universities.js
import { query } from "./_generated/server";

export const getAllUnique = query({
  handler: async (ctx) => {
    const programs = await ctx.db.query("programs").collect();

    // This logic finds all unique universities and counts their programs.
    const universityMap = new Map();

    for (const program of programs) {
      if (!universityMap.has(program.universityName)) {
        universityMap.set(program.universityName, {
          name: program.universityName,
          location: program.location, // Assumes location is consistent
          imageUrl: program.imageUrl, // Takes the image from the first program found
          programCount: 0,
        });
      }
      universityMap.get(program.universityName).programCount++;
    }

    return Array.from(universityMap.values());
  },
});