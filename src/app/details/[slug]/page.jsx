'use client'; // This page uses hooks for interactivity, so it must be a client component.

import React from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";
import { useCompareStore } from "@/hooks/useCompareStore";

import Image from 'next/image';

import { 
  University, Globe, Calendar, Clock, DollarSign, Award, FileText, BookOpen, 
  Briefcase, CheckCircle, ArrowRight, Heart, Share2, GraduationCap, Building,
  FlaskConical, Users, Star, BrainCircuit, Download, Wallet, Home, Shield, Plane, Scale,
  Trophy
} from 'lucide-react';

// --- Shadcn UI Imports ---
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ProgramCard from "@/components/Card/ProgramCard"; // Assuming this is your reusable card component
import Navbar from '@/components/Home/Navbar';
import Footer from '@/components/Home/Footer';

// --- Reusable Sub-Components ---
const StatCard = ({ icon, label, value }) => (
  <div className="flex items-start gap-4">
    <div className="text-blue-500 dark:text-blue-400 mt-1">{icon}</div>
    <div>
      <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
      <p className="text-xl font-bold text-gray-900 dark:text-white">{value}</p>
    </div>
  </div>
);

const InfoCard = ({ icon, title, items }) => (
  <Card className="bg-slate-50 dark:bg-gray-800/50 border-dashed">
    <CardHeader>
        <div className="flex items-center gap-4">
            <div className="p-3 bg-muted rounded-full">{icon}</div>
            <CardTitle>{title}</CardTitle>
        </div>
    </CardHeader>
    <CardContent>
      <ul className="space-y-1 text-sm text-muted-foreground list-disc pl-5">
        {items?.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </CardContent>
  </Card>
);

const CostBreakdownRow = ({ icon, label, amountUSD }) => (
  <div className="flex justify-between items-center py-4 border-b border-border/50">
    <div className="flex items-center gap-3">
      {icon}
      <span className="text-muted-foreground">{label}</span>
    </div>
    <div className="text-right">
      <p className="font-semibold text-foreground">${amountUSD?.toLocaleString()}</p>
      <p className="text-xs text-muted-foreground">~ {(amountUSD * 120.5).toLocaleString()} BDT</p>
    </div>
  </div>
);

// --- Main Page Component ---
export default function ProgramDetailsPage() {
  const params = useParams();
  const slug = params.slug;

  // --- Fetch Live Data from Convex ---
  const programDetails = useQuery(api.programs.getBySlug, { slug: slug });
  const relatedPrograms = useQuery(api.programs.getRelated, programDetails ? { currentProgramId: programDetails._id } : "skip");

  const { items, addItem } = useCompareStore();
  
  // Show a loading state while data is being fetched
  if (programDetails === undefined) {
    return <div className="flex h-screen items-center justify-center">Loading program...</div>;
  }

  // Handle case where program is not found
  if (programDetails === null) {
    return <div className="flex h-screen items-center justify-center">Program not found.</div>;
  }

  const { _id, programName, universityName, location, imageUrl, ...details } = programDetails;
  
  const programForCompare = {
    id: _id,
    name: programName,
    university: universityName,
    imageUrl: imageUrl,
  };
  const isInCompare = items.find((item) => item.id === programForCompare.id);
  const isCompareFull = items.length >= 2;
  
  const totalCost = (details.costAndAid?.annualTuition || 0) + (details.costAndAid?.livingCosts || 0) + (details.costAndAid?.ancillaryFees || 0) + (details.costAndAid?.healthInsurance || 0);

  // --- Helper function to parse curriculum ---
  const parseCurriculum = (curriculumString) => {
      if (!curriculumString) return [];
      const parts = curriculumString.split('\n\n');
      const years = [];
      for (let i = 0; i < parts.length; i += 2) {
          if (parts[i] || parts[i+1]) {
              years.push({
                  year: (i / 2) + 1,
                  semesters: [
                      { term: "Fall", courses: parts[i]?.split('\n').filter(c => c) || [] },
                      { term: "Spring", courses: parts[i+1]?.split('\n').filter(c => c) || [] }
                  ]
              });
          }
      }
      return years;
  };
  const curriculumData = parseCurriculum(details.curriculum);

  return (
    <div className="mt-10">
        <Navbar/>
      {/* --- Hero Section --- */}
      <header className="relative w-full h-[60vh] min-h-[400px] text-white">
        {imageUrl && (
            <Image
                src={imageUrl}
                alt={`${programName} at ${universityName}`}
                fill
                priority
                className="object-cover"
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20" />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-end pb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="flex items-center gap-2 text-sm">
              <p className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full">{details.degreeLevel}</p>
              <p className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full">{details.deliveryMode}</p>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight my-4">{programName}</h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-lg text-gray-300">
              <div className="flex items-center gap-2"><University className="text-blue-500" size={20} /><span>{universityName}</span></div>
              <div className="flex items-center gap-2"><Globe className="text-blue-500" size={20} /><span>{location}</span></div>
            </div>
          </motion.div>
        </div>
      </header>
      
      {/* --- Main Content --- */}
      <main className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.aside initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="lg:col-span-3 space-y-8">


            {/* First left */}
            <Card>
              <CardContent className="p-6 space-y-6">
                <StatCard icon={<DollarSign size={24} />} label="Tuition Fee / year" value={`$${details.tuitionFee?.toLocaleString()}`} />
                {details.worldRanking && (
                    <StatCard icon={<Trophy size={24} />} label="World Ranking" value={details.worldRanking} />
                )}
                <StatCard icon={<Award size={28} />} label="Duration" value={details.duration + " Years"} />
                <StatCard icon={<Calendar size={24} />} label="Application Deadline" value={details.applyBy} />
                <StatCard icon={<Clock size={24} />} label="Program Starts" value={details.startsOn} />
              </CardContent>
              <div className="p-6 pt-0">
                <div className="flex gap-2">
                    <Button variant="outline" className="w-full cursor-pointer" onClick={() => addItem(programForCompare)} disabled={isInCompare || isCompareFull}>
                        <Scale size={16} className="" />{isInCompare ? "Added" : "Add to Compare"}
                    </Button>
                    {/* <Button variant="outline"><Heart size={16} /></Button> */}
                </div>
              </div>
            </Card>


            {/* Second left */}
            <Card>
              <CardHeader><CardTitle>Key Highlights</CardTitle></CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {details.keyHighlights?.map((highlight, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="text-muted-foreground">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.aside>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} className="lg:col-span-9 mt-5 md:mt-0">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 mb-6 h-auto gap-2">
                <TabsTrigger className="cursor-pointer" value="overview">Overview</TabsTrigger>
                <TabsTrigger className="cursor-pointer" value="requirements">Admissions</TabsTrigger>
                <TabsTrigger className="cursor-pointer" value="curriculum">Curriculum</TabsTrigger>
                <TabsTrigger className="cursor-pointer" value="costs">Cost & Aid</TabsTrigger>
                <TabsTrigger className="cursor-pointer" value="career">Career Path</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-8">
                <p className="text-muted-foreground leading-relaxed">{details.overviewDescription}</p>
                <div className="grid md:grid-cols-2 gap-6">
                    <InfoCard icon={<BrainCircuit className="h-6 w-6 text-blue-500" />} title="Learning Outcomes" items={details.learningOutcomes} />
                    <InfoCard icon={<FlaskConical className="h-6 w-6 text-green-500" />} title="Teaching Methods" items={details.teachingMethods} />
                    <InfoCard icon={<Users className="h-6 w-6 text-purple-500" />} title="International Opportunities" items={details.internationalOpportunities} />
                    <InfoCard icon={<Star className="h-6 w-6 text-yellow-500" />} title="Program Advantages" items={details.programAdvantages} />
                </div>
              </TabsContent>

              <TabsContent value="requirements">
                <Card><CardHeader><CardTitle>Academic Requirements</CardTitle></CardHeader><CardContent><ul className="list-disc pl-5 space-y-2 text-muted-foreground">{details.academicRequirements?.map((req, i) => <li key={i}>{req}</li>)}</ul></CardContent></Card>
                <Card className="mt-6"><CardHeader><CardTitle>Language Requirements</CardTitle></CardHeader><CardContent><Table><TableHeader><TableRow><TableHead>Test</TableHead><TableHead className="text-right">Minimum Score</TableHead></TableRow></TableHeader><TableBody>{details.languageRequirements?.ielts && <TableRow><TableCell className="font-medium">IELTS</TableCell><TableCell className="text-right">{details.languageRequirements.ielts}</TableCell></TableRow>}{details.languageRequirements?.toefl && <TableRow><TableCell className="font-medium">TOEFL iBT</TableCell><TableCell className="text-right">{details.languageRequirements.toefl}</TableCell></TableRow>}{details.languageRequirements?.other && <TableRow><TableCell className="font-medium">Other</TableCell><TableCell className="text-right">{details.languageRequirements.other}</TableCell></TableRow>}</TableBody></Table></CardContent></Card>
                <Card className="mt-6"><CardHeader><CardTitle>Application Documents</CardTitle></CardHeader><CardContent><ul className="list-disc pl-5 space-y-2 text-muted-foreground">{details.applicationDocuments?.map((doc, i) => <li key={i}>{doc}</li>)}</ul></CardContent></Card>
              </TabsContent>

              <TabsContent value="curriculum">
                {curriculumData.map((yearData) => (
                    <div key={yearData.year} className="mb-8">
                        <h3 className="text-2xl font-bold mb-4">Year {yearData.year}</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {yearData.semesters.map((sem) => ( sem.courses.length > 0 &&
                                <Card key={sem.term}>
                                    <CardHeader><CardTitle>{sem.term} Semester</CardTitle></CardHeader>
                                    <CardContent><ul className="list-disc pl-5 space-y-2 text-muted-foreground text-sm">{sem.courses.map((course) => <li key={course}>{course}</li>)}</ul></CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                ))}
              </TabsContent>

              <TabsContent value="costs">
                <Card>
                    <CardHeader><CardTitle>Estimated Annual & One-Time Costs</CardTitle></CardHeader>
                    <CardContent>
                        <CostBreakdownRow icon={<GraduationCap className="h-5 w-5 text-blue-500"/>} label="Annual Tuition Fees" amountUSD={details.tuitionFee} />
                        <CostBreakdownRow icon={<Home className="h-5 w-5 text-green-500"/>} label="Estimated Living Costs" amountUSD={details.costAndAid?.livingCosts} />
                        <CostBreakdownRow icon={<Building className="h-5 w-5 text-purple-500"/>} label="Compulsory Ancillary Fees" amountUSD={details.costAndAid?.ancillaryFees} />
                        <CostBreakdownRow icon={<Shield className="h-5 w-5 text-red-500"/>} label="Mandatory Health Insurance" amountUSD={details.costAndAid?.healthInsurance} />
                        <div className="py-4 border-b border-border/50 bg-slate-50 dark:bg-gray-800/50 -mx-6 px-6"><div className="flex justify-between items-center font-bold"><span>Estimated Total / Year</span><div className="text-right"><p className="text-lg">${totalCost.toLocaleString()}</p><p className="text-xs font-normal text-muted-foreground">~ {(totalCost * 117.5).toLocaleString()} BDT</p></div></div></div>
                        <CostBreakdownRow icon={<Plane className="h-5 w-5 text-orange-500"/>} label="One-Time Setup Costs (Flights, etc.)" amountUSD={details.costAndAid?.oneTimeCosts} />
                        <CostBreakdownRow icon={<Wallet className="h-5 w-5 text-indigo-500"/>} label="Visa & Application Costs" amountUSD={details.costAndAid?.visaCosts} />
                    </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="career">
                <Card><CardHeader><CardTitle>Career Prospects</CardTitle></CardHeader><CardContent><p className="text-muted-foreground leading-relaxed">{details.careerProspects}</p></CardContent></Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </main>
      
      <section className="container mx-auto px-4 py-20">
        <div className="mb-12"><h2 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white">Similar Programs You Might Like</h2><p className="mt-3 text-lg text-gray-600 dark:text-gray-400">Explore other leading programs in the field.</p></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-8">
          {relatedPrograms?.map((program) => (
            <ProgramCard key={program._id} program={program} />
          ))}
        </div>
      </section>
      <Footer/>
    </div>
  );
}
