// convex/schema.js
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Table for all university programs
  programs: defineTable({
    // Hero Section
    degreeLevel: v.string(),
    deliveryMode: v.string(),
    programName: v.string(),
    universityName: v.string(),
    location: v.string(),
    imageUrl: v.string(),
    // Sidebar 1
    tuitionFee: v.number(),
    applyBy: v.string(), // Storing dates as strings for simplicity
    startsOn: v.string(),
    duration: v.string(),
    worldRanking: v.optional(v.string()),
    // Sidebar 2
    keyHighlights: v.array(v.string()),
    // Overview
    overviewDescription: v.string(),
    learningOutcomes: v.array(v.string()),
    teachingMethods: v.array(v.string()),
    internationalOpportunities: v.array(v.string()),
    programAdvantages: v.array(v.string()),
    // Requirements
    academicRequirements: v.array(v.string()),
    languageRequirements: v.object({
        ielts: v.optional(v.string()),
        toefl: v.optional(v.string()),
        other: v.optional(v.string()),
    }),
    applicationDocuments: v.array(v.string()),
    // Curriculum (simplified as a single text field for now)
    curriculum: v.string(),
    // Cost & Aid
    costAndAid: v.object({
        livingCosts: v.number(),
        ancillaryFees: v.number(),
        healthInsurance: v.number(),
        oneTimeCosts: v.number(),
        visaCosts: v.number(),
    }),
    // Career Path
    careerProspects: v.string(),
    // Relations
    countryId: v.optional(v.id("countries")),
    subjectId: v.optional(v.id("subjects")),
    // Add this line for the readable URL
    slug: v.string(),
  }).index("by_slug", ["slug"]),

  // Table for subjects
  subjects: defineTable({
    name: v.string(),
    // imageUrl: v.string(),
    storageId: v.id("_storage"),
  }),

  // Table for countries
  countries: defineTable({
    name: v.string(),
    storageId: v.id("_storage"),
    description: v.string(),
    universityCount: v.string(),
  }),
});