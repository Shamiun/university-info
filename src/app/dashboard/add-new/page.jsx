'use client'; // This is a form with state, so it must be a client component.


import { useMutation, useQuery } from "convex/react"; // Import the useMutation hook
import { api } from "@/../convex/_generated/api"; // Import your API definitions
import { toast } from "sonner"
import { useRouter } from 'next/navigation';

import { useState } from 'react';
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils"; // Assuming you have this utility from shadcn
import { format } from "date-fns";

// Helper component for multi-line inputs
const MultiLineInput = ({ id, label, placeholder, value, onChange }) => (
    <div className="grid gap-3">
        <Label htmlFor={id}>{label}</Label>
        <Textarea id={id} placeholder={placeholder} className="min-h-24" value={value} onChange={onChange} />
        <p className="text-xs text-muted-foreground">Enter each point on a new line.</p>
    </div>
);

export default function Page() {

    const router = useRouter();
     // --- Add these lines to fetch data ---
  const subjects = useQuery(api.subjects.getAllWithProgramCount);
  const countries = useQuery(api.countries.getAll);

  // State management for all form fields
  const [formData, setFormData] = useState({
    // Hero Section
    degreeLevel: '',
    deliveryMode: 'On Campus',
    programName: '',
    universityName: '',
    location: '',
    imageUrl: '',
    // Sidebar 1
    tuitionFee: '',
    worldRanking: '',
    duration: '',
    // Sidebar 2
    keyHighlights: '',
    // Overview
    overviewDescription: '',
    learningOutcomes: '',
    teachingMethods: '',
    internationalOpportunities: '',
    programAdvantages: '',
    // Requirements
    academicRequirements: '',
    ieltsScore: '',
    toeflScore: '',
    otherLanguageTest: '',
    applicationDocuments: '',
    // Curriculum
    year1Fall: '', year1Spring: '',
    year2Fall: '', year2Spring: '',
    year3Fall: '', year3Spring: '',
    year4Fall: '', year4Spring: '',
    // Cost & Aid
    livingCosts: '', ancillaryFees: '', healthInsurance: '', oneTimeCosts: '', visaCosts: '',
    // Career Path
    careerProspects: '',
    countryId: '', // Add this line
    subjectId: '', // Add this line
  });
  
  const [applyDate, setApplyDate] = useState();
  const [startDate, setStartDate] = useState();

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (id, value) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };


   // Initialize the mutation
  const addProgram = useMutation(api.programs.addProgram);


 const handleSubmit = async () => { // Make the function async
    // ... your existing finalData transformation logic
// On submit, transform multi-line strings into arrays
    const finalData = {
        ...formData,
        keyHighlights: formData.keyHighlights.split('\n').filter(line => line.trim() !== ''),
        learningOutcomes: formData.learningOutcomes.split('\n').filter(line => line.trim() !== ''),
        teachingMethods: formData.teachingMethods.split('\n').filter(line => line.trim() !== ''),
        internationalOpportunities: formData.internationalOpportunities.split('\n').filter(line => line.trim() !== ''),
        programAdvantages: formData.programAdvantages.split('\n').filter(line => line.trim() !== ''),
        academicRequirements: formData.academicRequirements.split('\n').filter(line => line.trim() !== ''),
        applicationDocuments: formData.applicationDocuments.split('\n').filter(line => line.trim() !== ''),
        applyBy: applyDate ? format(applyDate, "PPP") : null,
        startsOn: startDate ? format(startDate, "PPP") : null,
    };
    try {
      // Call the mutation with the prepared data
      await addProgram({
        // Hero Section
        degreeLevel: finalData.degreeLevel,
        deliveryMode: finalData.deliveryMode,
        programName: finalData.programName,
        universityName: finalData.universityName,
        location: finalData.location,
        imageUrl: finalData.imageUrl,
        // Sidebar 1
        tuitionFee: Number(finalData.tuitionFee) || 0,
        applyBy: finalData.applyBy || 'N/A',
        startsOn: finalData.startsOn || 'N/A',
        duration: finalData.duration,
        worldRanking: finalData.worldRanking,
        // Sidebar 2
        keyHighlights: finalData.keyHighlights,
        // Overview
        overviewDescription: finalData.overviewDescription,
        learningOutcomes: finalData.learningOutcomes,
        teachingMethods: finalData.teachingMethods,
        internationalOpportunities: finalData.internationalOpportunities,
        programAdvantages: finalData.programAdvantages,
        // Requirements
        academicRequirements: finalData.academicRequirements,
        languageRequirements: {
            ielts: finalData.ieltsScore,
            toefl: finalData.toeflScore,
            other: finalData.otherLanguageTest,
        },
        applicationDocuments: finalData.applicationDocuments,
        // Curriculum (simplified)
        curriculum: [
            finalData.year1Fall, finalData.year1Spring,
            finalData.year2Fall, finalData.year2Spring,
            finalData.year3Fall, finalData.year3Spring,
            finalData.year4Fall, finalData.year4Spring,
        ].join('\n\n'),
        // Cost & Aid
        costAndAid: {
            livingCosts: Number(finalData.livingCosts) || 0,
            ancillaryFees: Number(finalData.ancillaryFees) || 0,
            healthInsurance: Number(finalData.healthInsurance) || 0,
            oneTimeCosts: Number(finalData.oneTimeCosts) || 0,
            visaCosts: Number(finalData.visaCosts) || 0,
        },
        // Career Path
        careerProspects: finalData.careerProspects,
      });

      toast("Program added successfully!")
      router.push('/dashboard/all-programs');
      // Optionally, reset the form here
    } catch (error) {
      console.error("Failed to add program:", error);
      toast("There was an error saving the program.")
    }
  };

  return (
    <SidebarProvider>
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">
              {/* Start */}
              <div className="mx-auto w-full max-w-6xl space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-semibold">Add New Program</h1>
                    
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* --- Left Column (Sidebars) --- */}
                    <aside className="lg:col-span-3 space-y-8">
                        {/* Card 2: Left First Sidebar */}
                        <Card>
                            <CardHeader><CardTitle>Key Information</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="tuitionFee">Tuition Fee / Year (USD)</Label>
                                    <Input id="tuitionFee" type="number" placeholder="e.g., 4250" value={formData.tuitionFee} onChange={handleInputChange} />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Application Deadline</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button variant={"outline"} className={cn("justify-start text-left font-normal", !applyDate && "text-muted-foreground")}>
                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                {applyDate ? format(applyDate, "PPP") : <span>Pick a date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={applyDate} onSelect={setApplyDate} /></PopoverContent>
                                    </Popover>
                                </div>
                                <div className="grid gap-2">
                                    <Label>Program Start Date</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button variant={"outline"} className={cn("justify-start text-left font-normal", !startDate && "text-muted-foreground")}>
                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                {startDate ? format(startDate, "PPP") : <span>Pick a date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0"><Calendar mode="single" selected={startDate} onSelect={setStartDate} /></PopoverContent>
                                    </Popover>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="duration">Duration</Label>
                                    <Input id="duration" type="text" placeholder="e.g., 3 Years" value={formData.duration} onChange={handleInputChange} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="worldRanking">World Ranking</Label>
                                    <Input id="worldRanking" type="text" placeholder="e.g., Top 4%" value={formData.worldRanking} onChange={handleInputChange} />
                                </div>
                            </CardContent>
                        </Card>
                        {/* Card 3: Left Second Sidebar */}
                        <Card>
                            <CardHeader><CardTitle>Key Highlights</CardTitle></CardHeader>
                            <CardContent>
                                <MultiLineInput id="keyHighlights" label="Highlights" placeholder="World-class faculty..." value={formData.keyHighlights} onChange={handleInputChange} />
                            </CardContent>
                        </Card>
                    </aside>

                    {/* --- Right Column (Main Content) --- */}
                    <main className="lg:col-span-9 space-y-8">
                        {/* Card 1: Top Hero Section */}
                        <Card>
                            <CardHeader><CardTitle>Program Header</CardTitle><CardDescription>This information will appear in the main hero section of the details page.</CardDescription></CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="programName">Program Name</Label>
                                        <Input id="programName" placeholder="e.g., Computer Engineering" value={formData.programName} onChange={handleInputChange} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="universityName">University Name</Label>
                                        <Input id="universityName" placeholder="e.g., Politecnico di Torino" value={formData.universityName} onChange={handleInputChange} />
                                    </div>

                                {/* --- START: Add this new section --- */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div className="grid gap-3">
        <Label htmlFor="countryId">Country</Label>
        <Select onValueChange={(value) => handleSelectChange('countryId', value)}>
            <SelectTrigger><SelectValue placeholder="Select a country" /></SelectTrigger>
            <SelectContent>
                {countries?.map(country => (
                    <SelectItem key={country._id} value={country._id}>{country.name}</SelectItem>
                ))}
            </SelectContent>
        </Select>
    </div>
    <div className="grid gap-3">
        <Label htmlFor="subjectId">Subject</Label>
        <Select onValueChange={(value) => handleSelectChange('subjectId', value)}>
            <SelectTrigger><SelectValue placeholder="Select a subject" /></SelectTrigger>
            <SelectContent>
                {subjects?.map(subject => (
                    <SelectItem key={subject._id} value={subject._id}>{subject.name}</SelectItem>
                ))}
            </SelectContent>
        </Select>
    </div>
</div>
{/* --- END: Add this new section --- */}

                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="location">Exact Full Location</Label>
                                    <Input id="location" placeholder="e.g., Turin, Italy" value={formData.location} onChange={handleInputChange} />
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="degreeLevel">Degree Level</Label>
                                        <Select onValueChange={(value) => handleSelectChange('degreeLevel', value)}><SelectTrigger><SelectValue placeholder="Select degree" /></SelectTrigger><SelectContent><SelectItem value="B.Sc.">B.Sc.</SelectItem><SelectItem value="M.Sc.">M.Sc.</SelectItem><SelectItem value="Ph.D.">Ph.D.</SelectItem></SelectContent></Select>
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="deliveryMode">Delivery Mode</Label>
                                        <Select onValueChange={(value) => handleSelectChange('deliveryMode', value)} defaultValue="On Campus"><SelectTrigger><SelectValue placeholder="Select mode" /></SelectTrigger><SelectContent><SelectItem value="On Campus">On Campus</SelectItem><SelectItem value="Online">Online</SelectItem><SelectItem value="Hybrid">Hybrid</SelectItem></SelectContent></Select>
                                    </div>
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="imageUrl">Header & Card Image URL</Label>
                                    <Input id="imageUrl" placeholder="https://images.unsplash.com/..." value={formData.imageUrl} onChange={handleInputChange} />
                                </div>
                            </CardContent>
                        </Card>
                        {/* Card 4: Overview */}
                        <Card>
                            <CardHeader><CardTitle>Program Overview</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                                <MultiLineInput id="overviewDescription" label="Overview Description" placeholder="The Computer Engineering programme..." value={formData.overviewDescription} onChange={handleInputChange} />
                                <div className="grid md:grid-cols-2 gap-4">
                                    <MultiLineInput id="learningOutcomes" label="Learning Outcomes" placeholder="Design and develop..." value={formData.learningOutcomes} onChange={handleInputChange} />
                                    <MultiLineInput id="teachingMethods" label="Teaching Methods" placeholder="Lectures and seminars..." value={formData.teachingMethods} onChange={handleInputChange} />
                                    <MultiLineInput id="internationalOpportunities" label="International Opportunities" placeholder="Exchange programs..." value={formData.internationalOpportunities} onChange={handleInputChange} />
                                    <MultiLineInput id="programAdvantages" label="Program Advantages" placeholder="Industry-relevant..." value={formData.programAdvantages} onChange={handleInputChange} />
                                </div>
                            </CardContent>
                        </Card>
                        {/* Card 5: Requirements */}
                        <Card>
                            <CardHeader><CardTitle>Admission Requirements</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                                <MultiLineInput id="academicRequirements" label="Academic Requirements" placeholder="High school diploma..." value={formData.academicRequirements} onChange={handleInputChange} />
                                <Label>Language Requirements</Label>
                                <div className="grid sm:grid-cols-3 gap-4 p-4 border rounded-lg">
                                    <div className="grid gap-2"><Label htmlFor="ieltsScore">IELTS Score</Label><Input id="ieltsScore" placeholder="e.g., 6.5" value={formData.ieltsScore} onChange={handleInputChange} /></div>
                                    <div className="grid gap-2"><Label htmlFor="toeflScore">TOEFL iBT Score</Label><Input id="toeflScore" placeholder="e.g., 80" value={formData.toeflScore} onChange={handleInputChange} /></div>
                                    <div className="grid gap-2"><Label htmlFor="otherLanguageTest">Other Test (e.g., PTE)</Label><Input id="otherLanguageTest" placeholder="e.g., C1 Advanced" value={formData.otherLanguageTest} onChange={handleInputChange} /></div>
                                </div>
                                <MultiLineInput id="applicationDocuments" label="Application Documents" placeholder="Completed application form..." value={formData.applicationDocuments} onChange={handleInputChange} />
                            </CardContent>
                        </Card>
                        {/* Card 6: Curriculum */}
                        <Card>
                            <CardHeader><CardTitle>Curriculum</CardTitle></CardHeader>
                            <CardContent className="space-y-6">
                                {[1, 2, 3, 4].map(year => (
                                    <div key={year}>
                                        <Label className="font-semibold text-lg">Year {year}</Label>
                                        <div className="grid md:grid-cols-2 gap-4 mt-2">
                                            <MultiLineInput id={`year${year}Fall`} label="Fall Semester Courses" placeholder="Calculus I..." value={formData[`year${year}Fall`]} onChange={handleInputChange} />
                                            <MultiLineInput id={`year${year}Spring`} label="Spring Semester Courses" placeholder="Linear Algebra..." value={formData[`year${year}Spring`]} onChange={handleInputChange} />
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                        {/* Card 7: Cost & Aid */}
                        <Card>
                            <CardHeader><CardTitle>Cost & Aid (USD)</CardTitle></CardHeader>
                            <CardContent className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                <div className="grid gap-2"><Label htmlFor="livingCosts">Estimated Living Costs</Label><Input id="livingCosts" type="number" placeholder="8400" value={formData.livingCosts} onChange={handleInputChange} /></div>
                                <div className="grid gap-2"><Label htmlFor="ancillaryFees">Ancillary Fees</Label><Input id="ancillaryFees" type="number" placeholder="500" value={formData.ancillaryFees} onChange={handleInputChange} /></div>
                                <div className="grid gap-2"><Label htmlFor="healthInsurance">Health Insurance</Label><Input id="healthInsurance" type="number" placeholder="600" value={formData.healthInsurance} onChange={handleInputChange} /></div>
                                <div className="grid gap-2"><Label htmlFor="oneTimeCosts">One-Time Setup Costs</Label><Input id="oneTimeCosts" type="number" placeholder="1500" value={formData.oneTimeCosts} onChange={handleInputChange} /></div>
                                <div className="grid gap-2"><Label htmlFor="visaCosts">Visa & Application Costs</Label><Input id="visaCosts" type="number" placeholder="250" value={formData.visaCosts} onChange={handleInputChange} /></div>
                            </CardContent>
                        </Card>
                        {/* Card 8: Career Path */}
                        <Card>
                            <CardHeader><CardTitle>Career Path</CardTitle></CardHeader>
                            <CardContent>
                                <MultiLineInput id="careerProspects" label="Career Prospects Description" placeholder="Graduates are highly sought after..." value={formData.careerProspects} onChange={handleInputChange} />
                            </CardContent>
                        </Card>
                <Button onClick={handleSubmit}>Save & Publish</Button>
                    </main>
                </div>
              </div>
              {/* End */}
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
