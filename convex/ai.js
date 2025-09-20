"use client";

import { action } from "./_generated/server";
import { v } from "convex/values";

// Helper function to create the expert prompt for each document type
const getPrompt = (docType, country) => {
    switch (docType) {
        case 'financialProof':
            return `You are an expert ${country} visa officer's assistant. Analyze the provided bank statement for a student visa application. Check for: 1. A clear 28-day transaction history. 2. A final closing balance sufficient for one year of tuition and living costs. 3. Any single large, unexplained deposits. Provide your feedback in the JSON format specified in the response schema.`;
        case 'sop':
            return `You are an expert admissions writing tutor for students applying to universities in ${country}. Analyze the provided Statement of Purpose (SOP). Check for: 1. A clear structure (introduction, body, conclusion). 2. Word count (ideally under 1000 words). 3. Common clichés or red-flag phrases. Provide your feedback in the JSON format specified in the response schema.`;
        case 'offerLetter':
            return `You are a detail-oriented university registrar. Analyze the provided university offer letter. Extract the following key details: University Name, Program Name, and Start Date. Note any potential ambiguities. Provide your feedback in the JSON format specified in the response schema.`;
        case 'sponsorLetter':
            return `You are a legal assistant specializing in immigration documents for ${country}. Analyze the provided sponsor letter. Check for: 1. A clearly stated relationship between the sponsor and the student. 2. An explicit commitment to cover both tuition and living expenses. Provide your feedback in the JSON format specified in the response schema.`;
        default:
            return "Analyze this document.";
    }
};


// --- FIX: This helper function converts an ArrayBuffer to Base64 without using Buffer ---
const arrayBufferToBase64 = (buffer) => {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
};


// This is the main action that your frontend will call
export const analyzeDocuments = action({
    args: {
        country: v.string(),
        files: v.object({
            financialProof: v.optional(v.id("_storage")),
            sop: v.optional(v.id("_storage")),
            offerLetter: v.optional(v.id("_storage")),
            sponsorLetter: v.optional(v.id("_storage")),
        }),
    },
    handler: async (ctx, { country, files }) => {
        const geminiApiKey = process.env.GEMINI_API_KEY;
        if (!geminiApiKey) {
            throw new Error("GEMINI_API_KEY environment variable is not set.");
        }

        const analysisPromises = [];
        const docTypes = Object.keys(files).filter(key => files[key] !== null);

        for (const docType of docTypes) {
            const storageId = files[docType];
            const file = await ctx.storage.get(storageId);
            if (!file) continue;

            // --- FIX: Use the new helper function instead of Buffer ---
            const imageBase64 = arrayBufferToBase64(await file.arrayBuffer());
            const prompt = getPrompt(docType, country);

            const payload = {
                contents: [
                    {
                        parts: [
                            { text: prompt },
                            { inlineData: { mimeType: "image/jpeg", data: imageBase64 } }
                        ]
                    }
                ],
                generationConfig: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: "OBJECT",
                        properties: {
                            title: { type: "STRING" },
                            score: { type: "NUMBER" },
                            passed: { type: "ARRAY", items: { type: "STRING" } },
                            issues: { type: "ARRAY", items: { type: "STRING" } },
                            suggestions: { type: "ARRAY", items: { type: "STRING" } },
                        },
                        required: ["title", "score", "passed", "issues", "suggestions"],
                    },
                },
            };

             // --- FIX: Updated the model name in the API URL ---
            const modelName = "gemini-2.5-pro-latest";
            const apiPromise = fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${geminiApiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })
            .then(res => res.json())
            .then(data => {
                if (!data.candidates || data.candidates.length === 0) {
                    console.error("Gemini API Error Response:", JSON.stringify(data, null, 2));
                    throw new Error("The AI model did not return a valid response. This may be due to content safety filters.");
                }
                const content = data.candidates[0].content;
                if (!content || !content.parts || content.parts.length === 0) {
                    throw new Error("Invalid response structure from Gemini API: Missing content parts.");
                }
                return JSON.parse(content.parts[0].text);
            });

            analysisPromises.push(apiPromise);
        }

        // const reports = await Promise.all(analysisPromises);
        // const overallScore = reports.reduce((acc, report) => acc + report.score, 0) / reports.length;

        // return {
        //     overallScore: Math.round(overallScore),
        //     reports: reports,
        // };

        const reports = await Promise.all(analysisPromises);
        
        // --- Best Practice: Delete the files after analysis ---
        for (const docType of docTypes) {
            const storageId = files[docType];
            await ctx.storage.delete(storageId);
        }
        
        const overallScore = reports.reduce((acc, report) => acc + report.score, 0) / reports.length;

        return {
            overallScore: Math.round(overallScore),
            reports: reports,
        };
    },
});
