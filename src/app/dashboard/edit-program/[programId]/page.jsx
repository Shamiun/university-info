'use client'; // This page uses hooks and state, so it must be a client component.

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { toast } from "sonner"
import { useQuery, useMutation } from "convex/react";
import { api } from "@/../convex/_generated/api";

import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format, parse } from "date-fns";

// Helper component for multi-line inputs
const MultiLineInput = ({ id, label, placeholder, value, onChange }) => (
    <div className="grid gap-3">
        <Label htmlFor={id}>{label}</Label>
        <Textarea id={id} placeholder={placeholder} className="min-h-24" value={value || ''} onChange={onChange} />
        <p className="text-xs text-muted-foreground">Enter each point on a new line.</p>
    </div>
);

export default function Page() {
  const router = useRouter();
  const params = useParams();
  const programId = params.programId;

  const program = useQuery(api.programs.getById, { id: programId });
  const updateProgram = useMutation(api.programs.updateProgram);

  // --- ADD THESE LINES ---
  const subjects = useQuery(api.subjects.getAllWithProgramCount);
  const countries = useQuery(api.countries.getAll);

  const [formData, setFormData] = useState(null);
  const [applyDate, setApplyDate] = useState();
  const [startDate, setStartDate] = useState();

  useEffect(() => {
    if (program) {
      // --- FIX: Logic to parse curriculum string back into separate fields ---
      const curriculumParts = (program.curriculum || '').split('\n\n');
      
      setFormData({
        ...program,
        keyHighlights: program.keyHighlights?.join('\n') || '',
        learningOutcomes: program.learningOutcomes?.join('\n') || '',
        teachingMethods: program.teachingMethods?.join('\n') || '',
        internationalOpportunities: program.internationalOpportunities?.join('\n') || '',
        programAdvantages: program.programAdvantages?.join('\n') || '',
        academicRequirements: program.academicRequirements?.join('\n') || '',
        applicationDocuments: program.applicationDocuments?.join('\n') || '',
        ieltsScore: program.languageRequirements?.ielts || '',
        toeflScore: program.languageRequirements?.toefl || '',
        otherLanguageTest: program.languageRequirements?.other || '',
        livingCosts: program.costAndAid?.livingCosts || '',
        ancillaryFees: program.costAndAid?.ancillaryFees || '',
        healthInsurance: program.costAndAid?.healthInsurance || '',
        oneTimeCosts: program.costAndAid?.oneTimeCosts || '',
        visaCosts: program.costAndAid?.visaCosts || '',
        // --- FIX: Populate curriculum fields from parsed string ---
        year1Fall: curriculumParts[0] || '', year1Spring: curriculumParts[1] || '',
        year2Fall: curriculumParts[2] || '', year2Spring: curriculumParts[3] || '',
        year3Fall: curriculumParts[4] || '', year3Spring: curriculumParts[5] || '',
        year4Fall: curriculumParts[6] || '', year4Spring: curriculumParts[7] || '',
      });
      if (program.applyBy && program.applyBy !== 'N/A') {
        setApplyDate(parse(program.applyBy, 'PPP', new Date()));
      }
      if (program.startsOn && program.startsOn !== 'N/A') {
        setStartDate(parse(program.startsOn, 'PPP', new Date()));
      }
    }
  }, [program]);

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSelectChange = (id, value) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    if (!formData) return;

    // --- FIX: Create a clean payload object to avoid sending extra fields like _creationTime ---
    const payload = {
        id: programId,
        degreeLevel: formData.degreeLevel,
        deliveryMode: formData.deliveryMode,
        programName: formData.programName,
        universityName: formData.universityName,
        location: formData.location,
        imageUrl: formData.imageUrl,
        tuitionFee: Number(formData.tuitionFee) || 0,
        applyBy: applyDate ? format(applyDate, "PPP") : 'N/A',
        startsOn: startDate ? format(startDate, "PPP") : 'N/A',
        duration: formData.duration,
        worldRanking: formData.worldRanking,
        keyHighlights: formData.keyHighlights.split('\n').filter(line => line.trim() !== ''),
        overviewDescription: formData.overviewDescription,
        learningOutcomes: formData.learningOutcomes.split('\n').filter(line => line.trim() !== ''),
        teachingMethods: formData.teachingMethods.split('\n').filter(line => line.trim() !== ''),
        internationalOpportunities: formData.internationalOpportunities.split('\n').filter(line => line.trim() !== ''),
        programAdvantages: formData.programAdvantages.split('\n').filter(line => line.trim() !== ''),
        academicRequirements: formData.academicRequirements.split('\n').filter(line => line.trim() !== ''),
        languageRequirements: {
            ielts: formData.ieltsScore,
            toefl: formData.toeflScore,
            other: formData.otherLanguageTest,
        },
        applicationDocuments: formData.applicationDocuments.split('\n').filter(line => line.trim() !== ''),
        curriculum: [
            formData.year1Fall, formData.year1Spring,
            formData.year2Fall, formData.year2Spring,
            formData.year3Fall, formData.year3Spring,
            formData.year4Fall, formData.year4Spring,
        ].join('\n\n'),
        costAndAid: {
            livingCosts: Number(formData.livingCosts) || 0,
            ancillaryFees: Number(formData.ancillaryFees) || 0,
            healthInsurance: Number(formData.healthInsurance) || 0,
            oneTimeCosts: Number(formData.oneTimeCosts) || 0,
            visaCosts: Number(formData.visaCosts) || 0,
        },
        careerProspects: formData.careerProspects,
    };
    
    try {
        await updateProgram(payload);
        toast("Program updated successfully!")
        router.push('/dashboard/all-programs');
    } catch (error) {
        console.error("Failed to update program:", error);
        toast("There was an error updating the program.")
    }
  };
  
  if (!formData) {
    return (
        <SidebarProvider>
            <AppSidebar variant="inset" /><SidebarInset><SiteHeader /><div className="flex flex-1 items-center justify-center">Loading program data...</div></SidebarInset>
        </SidebarProvider>
    );
  }

  return (
    <SidebarProvider>
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">
                <div className="mx-auto w-full max-w-6xl space-y-6">
                  <div className="flex items-center justify-between">
                      <h1 className="text-3xl font-semibold">Edit "{formData.programName}"</h1>
                      <Button onClick={handleSubmit}>Save Changes</Button>
                  </div>
                 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* --- Left Column (Sidebars) --- */}
                    <aside className="lg:col-span-3 space-y-8">
                      {/* Card 2: Left First Sidebar */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Key Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid gap-2">
                            <Label htmlFor="tuitionFee">
                              Tuition Fee / Year (USD)
                            </Label>
                            <Input
                              id="tuitionFee"
                              type="number"
                              placeholder="e.g., 4250"
                              value={formData.tuitionFee}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label>Application Deadline</Label>
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "justify-start text-left font-normal",
                                    !applyDate && "text-muted-foreground"
                                  )}
                                >
                                  <CalendarIcon className="mr-2 h-4 w-4" />
                                  {applyDate ? (
                                    format(applyDate, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0">
                                <Calendar
                                  mode="single"
                                  selected={applyDate}
                                  onSelect={setApplyDate}
                                />
                              </PopoverContent>
                            </Popover>
                          </div>
                          <div className="grid gap-2">
                            <Label>Program Start Date</Label>
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "justify-start text-left font-normal",
                                    !startDate && "text-muted-foreground"
                                  )}
                                >
                                  <CalendarIcon className="mr-2 h-4 w-4" />
                                  {startDate ? (
                                    format(startDate, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0">
                                <Calendar
                                  mode="single"
                                  selected={startDate}
                                  onSelect={setStartDate}
                                />
                              </PopoverContent>
                            </Popover>
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="duration">Duration</Label>
                            <Input
                              id="duration"
                              type="text"
                              placeholder="e.g., 3 Years"
                              value={formData.duration}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="worldRanking">World Ranking</Label>
                            <Input
                              id="worldRanking"
                              type="text"
                              placeholder="e.g., Top 4%"
                              value={formData.worldRanking}
                              onChange={handleInputChange}
                            />
                          </div>
                        </CardContent>
                      </Card>
                      {/* Card 3: Left Second Sidebar */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Key Highlights</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <MultiLineInput
                            id="keyHighlights"
                            label="Highlights"
                            placeholder="World-class faculty..."
                            value={formData.keyHighlights}
                            onChange={handleInputChange}
                          />
                        </CardContent>
                      </Card>
                    </aside>

                    {/* --- Right Column (Main Content) --- */}
                    <main className="lg:col-span-9 space-y-8">
                      {/* Card 1: Top Hero Section */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Program Header</CardTitle>
                          <CardDescription>
                            This information will appear in the main hero
                            section of the details page.
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="programName">Program Name</Label>
                              <Input
                                id="programName"
                                placeholder="e.g., Computer Engineering"
                                value={formData.programName}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="universityName">
                                University Name
                              </Label>
                              <Input
                                id="universityName"
                                placeholder="e.g., Politecnico di Torino"
                                value={formData.universityName}
                                onChange={handleInputChange}
                              />
                            </div>

                            {/* --- START: Add this new section --- */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div className="grid gap-3">
        <Label htmlFor="countryId">Country</Label>
        <Select onValueChange={(value) => handleSelectChange('countryId', value)} value={formData.countryId}>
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
        <Select onValueChange={(value) => handleSelectChange('subjectId', value)} value={formData.subjectId}>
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
                            <Label htmlFor="location">
                              Exact Full Location
                            </Label>
                            <Input
                              id="location"
                              placeholder="e.g., Turin, Italy"
                              value={formData.location}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="grid gap-2">
                              <Label htmlFor="degreeLevel">Degree Level</Label>
                              {/* <Select
                                onValueChange={(value) =>
                                  handleSelectChange("degreeLevel", value)
                                }
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select degree" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="B.Sc.">B.Sc.</SelectItem>
                                  <SelectItem value="M.Sc.">M.Sc.</SelectItem>
                                  <SelectItem value="Ph.D.">Ph.D.</SelectItem>
                                </SelectContent>
                              </Select> */}
                              <Select onValueChange={(value) => handleSelectChange('degreeLevel', value)} value={formData.degreeLevel}><SelectTrigger><SelectValue placeholder="Select degree" /></SelectTrigger><SelectContent><SelectItem value="B.Sc.">B.Sc.</SelectItem><SelectItem value="M.Sc.">M.Sc.</SelectItem><SelectItem value="Ph.D.">Ph.D.</SelectItem></SelectContent></Select>
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="deliveryMode">
                                Delivery Mode
                              </Label>
                              <Select
                                onValueChange={(value) =>
                                  handleSelectChange("deliveryMode", value)
                                }
                                defaultValue="On Campus"
                              >
                                <SelectTrigger>
                                  <SelectValue placeholder="Select mode" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="On Campus">
                                    On Campus
                                  </SelectItem>
                                  <SelectItem value="Online">Online</SelectItem>
                                  <SelectItem value="Hybrid">Hybrid</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="imageUrl">
                              Header & Card Image URL
                            </Label>
                            <Input
                              id="imageUrl"
                              placeholder="https://images.unsplash.com/..."
                              value={formData.imageUrl}
                              onChange={handleInputChange}
                            />
                          </div>
                        </CardContent>
                      </Card>
                      {/* Card 4: Overview */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Program Overview</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <MultiLineInput
                            id="overviewDescription"
                            label="Overview Description"
                            placeholder="The Computer Engineering programme..."
                            value={formData.overviewDescription}
                            onChange={handleInputChange}
                          />
                          <div className="grid md:grid-cols-2 gap-4">
                            <MultiLineInput
                              id="learningOutcomes"
                              label="Learning Outcomes"
                              placeholder="Design and develop..."
                              value={formData.learningOutcomes}
                              onChange={handleInputChange}
                            />
                            <MultiLineInput
                              id="teachingMethods"
                              label="Teaching Methods"
                              placeholder="Lectures and seminars..."
                              value={formData.teachingMethods}
                              onChange={handleInputChange}
                            />
                            <MultiLineInput
                              id="internationalOpportunities"
                              label="International Opportunities"
                              placeholder="Exchange programs..."
                              value={formData.internationalOpportunities}
                              onChange={handleInputChange}
                            />
                            <MultiLineInput
                              id="programAdvantages"
                              label="Program Advantages"
                              placeholder="Industry-relevant..."
                              value={formData.programAdvantages}
                              onChange={handleInputChange}
                            />
                          </div>
                        </CardContent>
                      </Card>
                      {/* Card 5: Requirements */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Admission Requirements</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <MultiLineInput
                            id="academicRequirements"
                            label="Academic Requirements"
                            placeholder="High school diploma..."
                            value={formData.academicRequirements}
                            onChange={handleInputChange}
                          />
                          <Label>Language Requirements</Label>
                          <div className="grid sm:grid-cols-3 gap-4 p-4 border rounded-lg">
                            <div className="grid gap-2">
                              <Label htmlFor="ieltsScore">IELTS Score</Label>
                              <Input
                                id="ieltsScore"
                                placeholder="e.g., 6.5"
                                value={formData.ieltsScore}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="toeflScore">
                                TOEFL iBT Score
                              </Label>
                              <Input
                                id="toeflScore"
                                placeholder="e.g., 80"
                                value={formData.toeflScore}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="grid gap-2">
                              <Label htmlFor="otherLanguageTest">
                                Other Test (e.g., PTE)
                              </Label>
                              <Input
                                id="otherLanguageTest"
                                placeholder="e.g., C1 Advanced"
                                value={formData.otherLanguageTest}
                                onChange={handleInputChange}
                              />
                            </div>
                          </div>
                          <MultiLineInput
                            id="applicationDocuments"
                            label="Application Documents"
                            placeholder="Completed application form..."
                            value={formData.applicationDocuments}
                            onChange={handleInputChange}
                          />
                        </CardContent>
                      </Card>
                      {/* Card 6: Curriculum */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Curriculum</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          {[1, 2, 3, 4].map((year) => (
                            <div key={year}>
                              <Label className="font-semibold text-lg">
                                Year {year}
                              </Label>
                              <div className="grid md:grid-cols-2 gap-4 mt-2">
                                <MultiLineInput
                                  id={`year${year}Fall`}
                                  label="Fall Semester Courses"
                                  placeholder="Calculus I..."
                                  value={formData[`year${year}Fall`]}
                                  onChange={handleInputChange}
                                />
                                <MultiLineInput
                                  id={`year${year}Spring`}
                                  label="Spring Semester Courses"
                                  placeholder="Linear Algebra..."
                                  value={formData[`year${year}Spring`]}
                                  onChange={handleInputChange}
                                />
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                      {/* Card 7: Cost & Aid */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Cost & Aid (USD)</CardTitle>
                        </CardHeader>
                        <CardContent className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="livingCosts">
                              Estimated Living Costs
                            </Label>
                            <Input
                              id="livingCosts"
                              type="number"
                              placeholder="8400"
                              value={formData.livingCosts}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="ancillaryFees">
                              Ancillary Fees
                            </Label>
                            <Input
                              id="ancillaryFees"
                              type="number"
                              placeholder="500"
                              value={formData.ancillaryFees}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="healthInsurance">
                              Health Insurance
                            </Label>
                            <Input
                              id="healthInsurance"
                              type="number"
                              placeholder="600"
                              value={formData.healthInsurance}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="oneTimeCosts">
                              One-Time Setup Costs
                            </Label>
                            <Input
                              id="oneTimeCosts"
                              type="number"
                              placeholder="1500"
                              value={formData.oneTimeCosts}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="visaCosts">
                              Visa & Application Costs
                            </Label>
                            <Input
                              id="visaCosts"
                              type="number"
                              placeholder="250"
                              value={formData.visaCosts}
                              onChange={handleInputChange}
                            />
                          </div>
                        </CardContent>
                      </Card>
                      {/* Card 8: Career Path */}
                      <Card>
                        <CardHeader>
                          <CardTitle>Career Path</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <MultiLineInput
                            id="careerProspects"
                            label="Career Prospects Description"
                            placeholder="Graduates are highly sought after..."
                            value={formData.careerProspects}
                            onChange={handleInputChange}
                          />
                        </CardContent>
                      </Card>
                      {/* <Button onClick={handleSubmit}>Save & Publish</Button> */}
                    </main>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
