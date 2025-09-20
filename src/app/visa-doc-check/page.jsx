'use client'; // This page is highly interactive.

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { 
  FileText, Banknote, GraduationCap, UserCheck, UploadCloud, Loader2, 
  CheckCircle2, AlertTriangle, Lightbulb, X
} from 'lucide-react';

// --- Convex and Shadcn UI Imports ---
import { useAction, useMutation } from "convex/react";
import { api } from "@/../convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Navbar from '@/components/Home/Navbar';
import Footer from '@/components/Home/Footer';

// --- DUMMY DATA for Autocomplete ---
const countries = ['Canada', 'United States', 'United Kingdom', 'Australia', 'Germany', 'New Zealand'];

// --- Reusable Autocomplete Component ---
const CustomAutocomplete = ({ options, value, onValueChange, placeholder }) => {
  const [inputValue, setInputValue] = useState(value);
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) setIsOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [wrapperRef]);
  
  const handleInputChange = (e) => {
    const text = e.target.value;
    setInputValue(text);
    onValueChange(text);
    if (text.length > 0) {
      setSuggestions(options.filter(opt => opt.toLowerCase().includes(text.toLowerCase())));
      setIsOpen(true);
    } else {
      setSuggestions([]);
      setIsOpen(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion);
    onValueChange(suggestion);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={wrapperRef}>
      <Input type="text" placeholder={placeholder} value={inputValue} onChange={handleInputChange} onFocus={() => setIsOpen(true)} />
      <AnimatePresence>
        {isOpen && suggestions.length > 0 && (
          <motion.ul initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="absolute z-10 w-full mt-1 bg-card border rounded-md shadow-lg max-h-60 overflow-y-auto">
            {suggestions.map((suggestion, index) => (
              <li key={index} className="px-3 py-2 text-sm cursor-pointer hover:bg-muted" onClick={() => handleSuggestionClick(suggestion)}>{suggestion}</li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Reusable Document Uploader Component ---
const DocumentUploader = ({ title, description, icon, file, setFile }) => {
  const fileInputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [file]);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleRemoveFile = () => {
    setFile(null);
    setPreviewUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  if (file && previewUrl) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                <div className="p-3 bg-muted rounded-full">{icon}</div>
                <div className="flex-1">
                    <CardTitle>{title}</CardTitle>
                    <CardDescription>{file.name}</CardDescription>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={handleRemoveFile}><X className="h-4 w-4" /></Button>
            </CardHeader>
            <CardContent>
                <div className="relative w-full h-40 rounded-lg overflow-hidden">
                    <Image src={previewUrl} alt="Document Preview" layout="fill" className="object-contain p-2" />
                </div>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card>
        <CardHeader className="flex flex-row items-start gap-4 space-y-0">
            <div className="p-3 bg-muted rounded-full">{icon}</div>
            <div className="flex-1">
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </div>
        </CardHeader>
        <CardContent>
            <div 
                className="flex flex-col items-center justify-center w-full min-h-[10rem] border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted transition-colors"
                onClick={() => fileInputRef.current?.click()}
            >
                <div className="flex flex-col items-center justify-center py-6 text-muted-foreground">
                    <UploadCloud className="w-8 h-8 mb-2" />
                    <p className="text-sm font-semibold">Click to upload image</p>
                    <p className="text-xs">(PNG or JPG)</p>
                </div>
            </div>
            <Input id={`file-upload-${title}`} ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg" />
        </CardContent>
    </Card>
  );
};

// --- MAIN PAGE COMPONENT ---
export default function VisaDocCheckPage() {
  const [selectedCountry, setSelectedCountry] = useState('');
  const [files, setFiles] = useState({
    financialProof: null,
    sop: null,
    offerLetter: null,
    sponsorLetter: null,
  });
  const [status, setStatus] = useState('idle'); // idle, uploading, analyzing, complete
  const [results, setResults] = useState(null);

  // --- Convex Hooks ---
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const analyzeDocuments = useAction(api.visaActions.analyzeDocuments);

  const setFile = (docType, file) => {
    setFiles(prev => ({ ...prev, [docType]: file }));
  };

  const uploadedFilesCount = Object.values(files).filter(Boolean).length;

  const handleAnalyzeAll = async () => {
    if (!selectedCountry || uploadedFilesCount === 0) {
      alert("Please select a country and upload at least one document.");
      return;
    }
    setStatus('uploading');
    setResults(null);
    
    try {
      const uploadedFileIds = {
        financialProof: null,
        sop: null,
        offerLetter: null,
        sponsorLetter: null,
      };

      for (const docType in files) {
        if (files[docType]) {
          const postUrl = await generateUploadUrl();
          const result = await fetch(postUrl, {
            method: "POST",
            headers: { "Content-Type": files[docType].type },
            body: files[docType],
          });
          const { storageId } = await result.json();
          uploadedFileIds[docType] = storageId;
        }
      }

      setStatus('analyzing');
      const analysisResult = await analyzeDocuments({
        country: selectedCountry,
        files: uploadedFileIds,
      });

      setResults(analysisResult);
      setStatus('complete');

    } catch (error) {
      console.error("Analysis failed:", error);
      alert("An error occurred during analysis. Please try again.");
      setStatus('idle');
    }
  };

  return (
    <div className="mt-10">
      <Navbar/>
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">Visa Documents</h1>
            <span className='text-4xl md:text-5xl font-black tracking-tight text-green-500'>Pre-Checker</span>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">Get instant feedback on your key visa documents to catch common mistakes before you submit.</p>
          </motion.div>
        </header>

        <main className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Step 1: Select Your Target Country</CardTitle>
              <CardDescription>Requirements vary by country. This helps our AI provide the most accurate feedback.</CardDescription>
            </CardHeader>
            <CardContent>
              <CustomAutocomplete options={countries} value={selectedCountry} onValueChange={setSelectedCountry} placeholder="Type to search for a country..." />
            </CardContent>
          </Card>

          <AnimatePresence>
            {selectedCountry && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="space-y-8">
                <div className="text-center">
                    <h2 className="text-2xl font-bold">Step 2: Upload Your Documents</h2>
                    <p className="text-muted-foreground">Upload a clear screenshot or photo of each document for analysis.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <DocumentUploader title="Financial Proof" description="Your 28-day bank statement." icon={<Banknote className="h-6 w-6 text-green-500" />} file={files.financialProof} setFile={(file) => setFile('financialProof', file)} />
                  <DocumentUploader title="Statement of Purpose" description="Your SOP or Letter of Intent." icon={<FileText className="h-6 w-6 text-blue-500" />} file={files.sop} setFile={(file) => setFile('sop', file)} />
                  <DocumentUploader title="Proof of Acceptance" description="Your university offer letter." icon={<GraduationCap className="h-6 w-6 text-purple-500" />} file={files.offerLetter} setFile={(file) => setFile('offerLetter', file)} />
                  <DocumentUploader title="Sponsor Letter" description="Affidavit of Support from your sponsor." icon={<UserCheck className="h-6 w-6 text-orange-500" />} file={files.sponsorLetter} setFile={(file) => setFile('sponsorLetter', file)} />
                </div>
                <div className="pt-4">
                    <Button size="lg" className="w-full" onClick={handleAnalyzeAll} disabled={uploadedFilesCount === 0 || status === 'analyzing' || status === 'uploading'}>
                        {status === 'uploading' ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Uploading...</> : 
                         status === 'analyzing' ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing...</> : 
                         `Analyze All (${uploadedFilesCount}) Documents`}
                    </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {status === 'complete' && results && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 pt-8">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold">Step 3: Review Your Analysis</h2>
                        <p className="text-muted-foreground">Here is the AI-powered feedback on your uploaded documents.</p>
                    </div>
                    <Card className="text-center">
                        <CardHeader>
                            <CardTitle className="text-lg text-muted-foreground">Overall Document Score</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="relative h-32 w-32 mx-auto">
                                <svg className="transform -rotate-90" viewBox="0 0 36 36"><path className="text-slate-200 dark:text-gray-700" stroke="currentColor" strokeWidth="2" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" /><motion.path className="text-green-500" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray={`${results.overallScore}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" initial={{ strokeDashoffset: 100 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 1, ease: "easeOut" }} /></svg>
                                <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold">{results.overallScore}%</div>
                            </div>
                        </CardContent>
                    </Card>
                    <div className="grid grid-cols-1 gap-6">
                        {results.reports.map((report, i) => (
                            <Card key={i}>
                                <CardHeader><CardTitle>{report.title}</CardTitle></CardHeader>
                                <CardContent className="space-y-4">
                                    {report.passed.length > 0 && (<div><h4 className="flex items-center gap-2 font-semibold text-green-600"><CheckCircle2 size={18} /> Checks Passed</h4><ul className="mt-2 list-disc pl-5 text-sm space-y-1">{report.passed.map((item, i) => <li key={i}>{item}</li>)}</ul></div>)}
                                    {report.issues.length > 0 && (<div><h4 className="flex items-center gap-2 font-semibold text-amber-600"><AlertTriangle size={18} /> Potential Issues</h4><ul className="mt-2 list-disc pl-5 text-sm space-y-1">{report.issues.map((item, i) => <li key={i}>{item}</li>)}</ul></div>)}
                                    {report.suggestions.length > 0 && (<div><h4 className="flex items-center gap-2 font-semibold text-blue-600"><Lightbulb size={18} /> Suggestions</h4><ul className="mt-2 list-disc pl-5 text-sm space-y-1">{report.suggestions.map((item, i) => <li key={i}>{item}</li>)}</ul></div>)}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
      <Footer/>
    </div>
  );
}
