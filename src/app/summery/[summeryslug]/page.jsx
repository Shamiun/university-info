'use client'; // This page will be dynamic based on the URL slug.

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  University, Globe, Trophy, CheckCircle, Briefcase, FileClock, 
  Banknote, Home, ShieldCheck, ArrowRight, Printer,
  TrendingUp
} from 'lucide-react';

// --- Shadcn UI Imports ---
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Navbar from '@/components/Home/Navbar';
import Footer from '@/components/Home/Footer';

// --- DUMMY DATA ---
// This data would be fetched from Convex based on the program's slug.
const summaryData = {
  programName: 'Computer Engineering',
  universityName: 'Politecnico di Torino',
  location: 'Turin, Italy',
  heroImageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  logoUrl: 'https://placehold.co/100x100/ffffff/000000?text=Logo',
  costAndAid: {
    annualTuition: 4250,
    livingCosts: 8400,
    healthInsurance: 600,
  },
  worldRanking: 'Top 5% Globally',
  keyHighlights: [
    'World-class faculty members',
    'Industry-focused curriculum',
    'Internship opportunities',
  ],
  citySafety: 'High',
  careerProspects: ['Software Developer', 'Systems Analyst', 'Network Engineer'],
  postStudyWorkVisa: '2 Years',
  originalDetailsSlug: 'computer-engineering-politecnico-di-torino',
};

// --- Reusable Info Card Component ---
const InfoCard = ({ icon, title, children }) => (
    <Card className="w-full">
        <CardHeader className="flex flex-row items-center gap-4 space-y-0">
            {icon}
            <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
            {children}
        </CardContent>
    </Card>
);

// --- MAIN PARENT SUMMARY PAGE COMPONENT ---
export default function ParentSummaryPage() {
  const BDT_CONVERSION_RATE = 118.5; // This could be fetched from an API for live rates

  const totalAnnualUSD = summaryData.costAndAid.annualTuition + summaryData.costAndAid.livingCosts + summaryData.costAndAid.healthInsurance;
  const totalAnnualBDT = totalAnnualUSD * BDT_CONVERSION_RATE;

  return (
    <div className="mt-10 font-sans">
        <Navbar/>
      <div className="container mx-auto max-w-4xl px-4 py-12">
        
        {/* --- Header --- */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
            <div>
                <p className="font-semibold text-primary">University Program Summary</p>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">For Your Consideration</h1>
            </div>
            <Button variant="outline" onClick={() => window.print()} className="mt-4 sm:mt-0">
                <Printer className="mr-2 h-4 w-4" /> Print Summary
            </Button>
        </header>

        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
        >
            {/* --- Section 1: Overview --- */}
            <Card className="overflow-hidden">
                <div className="relative h-48 w-full">
                    <Image src={summaryData.heroImageUrl} alt="University Campus" fill className="object-cover" />
                </div>
                <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-6">
                    <img src={summaryData.logoUrl} alt="University Logo" className="w-24 h-24 rounded-lg shadow-md flex-shrink-0 -mt-16 sm:-mt-12 border-4 border-background" />
                    <div className="text-center sm:text-left">
                        <h2 className="text-2xl font-bold">{summaryData.programName}</h2>
                        <p className="text-lg text-muted-foreground">{summaryData.universityName}</p>
                        <p className="text-sm text-muted-foreground mt-1">{summaryData.location}</p>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* --- Section 2: Financial Commitment --- */}
                <InfoCard icon={<Banknote className="h-8 w-8 text-green-500" />} title="Financial Summary">
                    <div className="space-y-3 text-sm">
                        <div className="flex justify-between"><span>Annual Tuition Fee:</span> <span className="font-semibold">${summaryData.costAndAid.annualTuition.toLocaleString()}</span></div>
                        <div className="flex justify-between"><span>Est. Living Costs:</span> <span className="font-semibold">${summaryData.costAndAid.livingCosts.toLocaleString()}</span></div>
                        <div className="flex justify-between"><span>Health Insurance:</span> <span className="font-semibold">${summaryData.costAndAid.healthInsurance.toLocaleString()}</span></div>
                    </div>
                    <Separator className="my-4" />
                    <div className="text-center">
                        <p className="text-sm text-muted-foreground">Estimated Total Annual Cost</p>
                        <p className="text-3xl font-bold text-green-600">~ {Math.round(totalAnnualBDT / 100000).toLocaleString()} Lakh BDT</p>
                        <p className="text-xs text-muted-foreground">($ {totalAnnualUSD.toLocaleString()} USD)</p>
                    </div>
                </InfoCard>

                {/* --- Section 3: Reputation & Safety --- */}
                <InfoCard icon={<ShieldCheck className="h-8 w-8 text-blue-500" />} title="Reputation & Safety">
                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <Trophy className="h-6 w-6 text-amber-500" />
                            <div>
                                <p className="font-semibold">World Ranking</p>
                                <p className="text-sm text-muted-foreground">{summaryData.worldRanking}</p>
                            </div>
                        </div>
                        <div>
                            <p className="font-semibold mb-2">Key Highlights</p>
                            <ul className="space-y-2">
                                {summaryData.keyHighlights.map((highlight, i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <CheckCircle className="h-4 w-4 text-green-500" /> {highlight}
                                    </li>
                                ))}
                            </ul>
                        </div>
                         <div className="flex items-center gap-4">
                            <Globe className="h-6 w-6 text-purple-500" />
                            <div>
                                <p className="font-semibold">City Safety</p>
                                <p className="text-sm text-muted-foreground">{summaryData.citySafety} Safety Index</p>
                            </div>
                        </div>
                    </div>
                </InfoCard>
            </div>
            
            {/* --- Section 4: Return on Investment --- */}
            <InfoCard icon={<TrendingUp className="h-8 w-8 text-indigo-500" />} title="Return on Investment">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><Briefcase size={16}/> Potential Career Paths</h4>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                            {summaryData.careerProspects.map((career, i) => <li key={i}>{career}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-2 flex items-center gap-2"><FileClock size={16}/> Post-Study Work Visa</h4>
                        <p className="text-3xl font-bold">{summaryData.postStudyWorkVisa}</p>
                        <p className="text-sm text-muted-foreground">Graduates are eligible for a work permit of up to this duration.</p>
                    </div>
                </div>
            </InfoCard>

            {/* --- Section 5: Next Steps --- */}
            <div className="text-center pt-6">
                <p className="text-muted-foreground mb-4">For a complete breakdown of curriculum, admission requirements, and more:</p>
                <Button size="lg" asChild>
                    <a href={`/details/${summaryData.originalDetailsSlug}`}>
                        View Full Program Details <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                </Button>
            </div>
        </motion.div>
      </div>
      <Footer/>
    </div>
  );
}
