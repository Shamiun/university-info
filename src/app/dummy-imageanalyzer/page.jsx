'use client';
import { useState } from 'react';
import { useAction } from 'convex/react';
import { api } from '@/../convex/_generated/api';

export default function ImageAnalyzer() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const analyze = useAction(api.analyzeImage.analyzeImage);
  
//   const SYSTEM_PROMPT = "Analyze this image and describe all important elements. Focus on key visual features and their relationships.";
  const SYSTEM_PROMPT = "You are an expert admissions writing tutor for students applying to universities in United state of america. Analyze the provided Statement of Purpose (SOP). Check for: 1. A clear structure (introduction, body, conclusion). 2. Word count (ideally under 1000 words). 3. Common clichés or red-flag phrases. Provide your feedback.";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    setIsLoading(true);
    
    try {
      // Convert image to base64
      const reader = new FileReader();
      reader.readAsDataURL(file);
      
      reader.onload = async () => {
        const base64Data = (reader.result).split(',')[1];
        const analysis = await analyze({
          imageData: base64Data,
          mimeType: file.type,
          prompt: SYSTEM_PROMPT
        });
        setResult(analysis);
        setIsLoading(false);
      };
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full p-2 border rounded"
            disabled={isLoading}
          />
          <p className="text-sm text-gray-500 mt-1">
            Max 4MB (JPEG, PNG, WEBP)
          </p>
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? 'Analyzing...' : 'Analyze Image'}
        </button>
      </form>

      {result && (
        <div className="mt-6 p-4 border rounded-lg">
          <h3 className="font-bold text-lg mb-2">Analysis Result:</h3>
          <p className="whitespace-pre-wrap">{result}</p>
        </div>
      )}
    </div>
  );
}