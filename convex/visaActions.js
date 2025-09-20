import { v } from 'convex/values';
import { action } from './_generated/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Country-specific requirements
const countryRequirements = {
  Canada: {
    financialProof: {
      tuition: 20000,
      living: 10000,
      currency: 'CAD',
      duration: 28,
      largeDepositThreshold: 5000
    }
  },
  'United States': {
    financialProof: {
      tuition: 25000,
      living: 12000,
      currency: 'USD',
      duration: 30,
      largeDepositThreshold: 10000
    }
  },
  'United Kingdom': {
    financialProof: {
      tuition: 18000,
      living: 11000,
      currency: 'GBP',
      duration: 28,
      largeDepositThreshold: 5000
    }
  },
  Australia: {
    financialProof: {
      tuition: 22000,
      living: 15000,
      currency: 'AUD',
      duration: 30,
      largeDepositThreshold: 8000
    }
  },
  Germany: {
    financialProof: {
      tuition: 10000,
      living: 11000,
      currency: 'EUR',
      duration: 30,
      largeDepositThreshold: 5000
    }
  },
  'New Zealand': {
    financialProof: {
      tuition: 20000,
      living: 13000,
      currency: 'NZD',
      duration: 28,
      largeDepositThreshold: 7000
    }
  }
};

// Generate prompts for each document type
const getDocumentPrompt = (docType, country) => {
  const req = countryRequirements[country]?.[docType] || countryRequirements.Canada[docType];
  
  switch(docType) {
    case 'financialProof':
      return `You are an expert ${country} visa officer's assistant. Analyze this bank statement for a student visa application. The student needs to show proof of funds for tuition (${req.tuition} ${req.currency}) plus living expenses (${req.living} ${req.currency}), totaling ${req.tuition + req.living} ${req.currency}.
      
      Check for:
      1. Final closing balance above ${req.tuition + req.ling} ${req.currency}
      2. Statement covers at least ${req.duration} consecutive days
      3. Any large deposits (over ${req.largeDepositThreshold} ${req.currency}) in the last month
      
      Format response strictly as:
      PASSED:
      - [List passed checks]
      
      ISSUES:
      - [List potential issues]
      
      SUGGESTIONS:
      - [Provide suggestions]`;
      
    case 'sop':
      return `You are an ${country} university admissions expert. Analyze this Statement of Purpose for a student visa application.
      
      Check for:
      1. Word count (ideally 800-1200 words)
      2. Clear structure (introduction, body, conclusion)
      3. Professional tone
      4. Avoidance of red flag phrases ("settle permanently", "find a job")
      
      Format response strictly as:
      PASSED:
      - [List passed checks]
      
      ISSUES:
      - [List potential issues]
      
      SUGGESTIONS:
      - [Provide suggestions]`;
      
    case 'offerLetter':
      return `You are an expert document reviewer. Verify this university offer letter for a student visa application to ${country}.
      
      Check for:
      1. University name matches application
      2. Program name is correct
      3. Start date is valid
      4. Tuition fees are clearly stated
      
      Format response strictly as:
      PASSED:
      - [List passed checks]
      
      ISSUES:
      - [List potential issues]
      
      SUGGESTIONS:
      - [Provide suggestions]`;
      
    case 'sponsorLetter':
      return `You are a legal document expert. Review this Affidavit of Support for a ${country} student visa.
      
      Check for:
      1. Clear statement of sponsor's relationship to student
      2. Explicit commitment to cover all tuition and living expenses
      3. Sponsor's financial capacity
      4. Notarization if required
      
      Format response strictly as:
      PASSED:
      - [List passed checks]
      
      ISSUES:
      - [List potential issues]
      
      SUGGESTIONS:
      - [Provide suggestions]`;
      
    default:
      return 'Analyze this document for student visa requirements';
  }
};

// Parse Gemini response into structured format
const parseAnalysis = (response) => {
  const result = {
    passed: [],
    issues: [],
    suggestions: []
  };
  
  let currentSection = null;
  
  response.split('\n').forEach(line => {
    line = line.trim();
    
    if (line.startsWith('PASSED:')) {
      currentSection = 'passed';
    } else if (line.startsWith('ISSUES:')) {
      currentSection = 'issues';
    } else if (line.startsWith('SUGGESTIONS:')) {
      currentSection = 'suggestions';
    } else if (currentSection && line.startsWith('- ')) {
      result[currentSection].push(line.substring(2));
    }
  });
  
  return result;
};

// Calculate overall score
const calculateScore = (reports) => {
  let totalChecks = 0;
  let passedChecks = 0;
  
  reports.forEach(report => {
    totalChecks += report.passed.length + report.issues.length;
    passedChecks += report.passed.length;
  });
  
  return totalChecks > 0 
    ? Math.round((passedChecks / totalChecks) * 100)
    : 0;
};

// Main action to analyze documents
export const analyzeDocuments = action({
  args: {
    country: v.string(),
    files: v.object({
      financialProof: v.union(v.id('_storage'), v.null()),
      sop: v.union(v.id('_storage'), v.null()),
      offerLetter: v.union(v.id('_storage'), v.null()),
      sponsorLetter: v.union(v.id('_storage'), v.null()),
    })
  },
  handler: async (ctx, { country, files }) => {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-pro' });
    
    const reports = [];
    
    // Process each document
    for (const [docType, storageId] of Object.entries(files)) {
      if (!storageId) continue;
      
      try {
        // Get file from storage
        const file = await ctx.storage.get(storageId);
        if (!file) continue;
        
        // // Convert to base64
        // const arrayBuffer = await file.arrayBuffer();
        // const base64Data = Buffer.from(arrayBuffer).toString('base64');

        // Convert to base64 using Uint8Array and reduce
        const arrayBuffer = await file.arrayBuffer();
        const uint8Array = new Uint8Array(arrayBuffer);
        
        // Convert Uint8Array to base64 without Buffer
        const base64Data = uint8Array.reduce(
          (data, byte) => data + String.fromCharCode(byte),
          ''
        );
        const base64 = btoa(base64Data);
        
        // Generate document-specific prompt
        const prompt = getDocumentPrompt(docType, country);
        
        // Analyze with Gemini
        const result = await model.generateContent([
          prompt,
          {
            inlineData: {
              data: base64Data,
              mimeType: file.type
            }
          }
        ]);
        
        const response = result.response.text();
        const analysis = parseAnalysis(response);
        
        reports.push({
          title: `${docType === 'sop' ? 'Statement of Purpose' : 
                  docType === 'financialProof' ? 'Financial Proof' : 
                  docType === 'offerLetter' ? 'Proof of Acceptance' : 
                  'Sponsor Letter'} Analysis`,
          ...analysis
        });
        
      } catch (error) {
        console.error(`Error analyzing ${docType}:`, error);
        reports.push({
          title: `${docType === 'sop' ? 'Statement of Purpose' : 
                  docType === 'financialProof' ? 'Financial Proof' : 
                  docType === 'offerLetter' ? 'Proof of Acceptance' : 
                  'Sponsor Letter'} Analysis`,
          passed: [],
          issues: ['Analysis failed. Please try again or upload a clearer image.'],
          suggestions: []
        });
      }
    }
    
    return {
      overallScore: calculateScore(reports),
      reports
    };
  }
});