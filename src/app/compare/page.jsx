'use client'; // This page uses charts and state, so it must be a client component.

import React, { useState } from 'react';
import Image from 'next/image'; // --- FIX: Import Next.js Image component ---
import { useCompareStore } from '@/hooks/useCompareStore';
import { useQuery } from "convex/react";
import { api } from "@/../convex/_generated/api";
import { motion } from 'framer-motion';
import { Scale, Search, X } from 'lucide-react';

// --- Shadcn UI Imports ---
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from '@/components/ui/button';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import Navbar from '@/components/Home/Navbar';
import Footer from '@/components/Home/Footer';

// --- Main Compare Page Component ---
export default function ComparePage() {
  const { items, addItem, removeItem } = useCompareStore();
  
  const programIds = items.map(item => item.id);
  const programDetails = useQuery(api.programs.getByIds, { ids: programIds });

  const program1 = programDetails?.[0];
  const program2 = programDetails?.[1];

  // Data prepared for charts
  const costChartData = [
    { name: "Tuition", [program1?.universityName]: program1?.tuitionFee, [program2?.universityName]: program2?.tuitionFee },
    { name: "Living", [program1?.universityName]: program1?.costAndAid?.livingCosts, [program2?.universityName]: program2?.costAndAid?.livingCosts },
  ];

  const metricsChartData = [
    { name: "World Rank", [program1?.universityName]: program1?.worldRanking ? (500 - parseInt(program1.worldRanking.replace(/\D/g,''))) : 0, [program2?.universityName]: program2?.worldRanking ? (500 - parseInt(program2.worldRanking.replace(/\D/g,''))) : 0 },
    { name: "IELTS Req.", [program1?.universityName]: program1?.languageRequirements?.ielts, [program2?.universityName]: program2?.languageRequirements?.ielts },
  ];
  
  // Data prepared for the table
  const tableData = [
    { category: 'Program Details', items: [
        { feature: 'Degree Level', p1: program1?.degreeLevel, p2: program2?.degreeLevel },
        { feature: 'Duration', p1: program1?.duration, p2: program2?.duration },
    ]},
    { category: 'Admissions', items: [
        { feature: 'Application Deadline', p1: program1?.applyBy, p2: program2?.applyBy },
        { feature: 'Start Date', p1: program1?.startsOn, p2: program2?.startsOn },
        { feature: 'IELTS Requirement', p1: program1?.languageRequirements?.ielts, p2: program2?.languageRequirements?.ielts },
    ]},
    { category: 'Cost (Annual USD)', items: [
        { feature: 'Tuition Fee', p1: `$${program1?.tuitionFee?.toLocaleString()}`, p2: `$${program2?.tuitionFee?.toLocaleString()}` },
        { feature: 'Living Costs', p1: `$${program1?.costAndAid?.livingCosts?.toLocaleString()}`, p2: `$${program2?.costAndAid?.livingCosts?.toLocaleString()}` },
    ]},
  ];

  return (
    <div className="mt-10" style={{
        '--color-program1': 'hsl(221.2 83.2% 53.3%)', // Blue
        '--color-program2': 'hsl(47.9 95.8% 53.1%)', // Yellow
    }}>

      <Navbar/>
      <div className="container mx-auto px-4 py-12">
        <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight">Program Comparison</h1>
            <p className="mt-4 text-lg text-muted-foreground">Select and compare programs to find your perfect fit.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <CompareSlot program={program1} onSelect={addItem} onRemove={removeItem} />
            <CompareSlot program={program2} onSelect={addItem} onRemove={removeItem} />
        </div>
        
        {program1 && program2 && (
            <motion.div initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 0.2}}>
                <section className="mb-16">
                    <h2 className="text-3xl font-bold text-center mb-8">At a Glance: Visual Comparison</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <Card>
                            <CardHeader><CardTitle>Estimated First-Year Cost (USD)</CardTitle><CardDescription>Lower is better.</CardDescription></CardHeader>
                            <CardContent>
                                <ChartContainer config={{}} className="h-80 w-full">
                                    <BarChart data={costChartData} accessibilityLayer>
                                        <CartesianGrid vertical={false} />
                                        <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                                        <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                                        <ChartTooltip content={<ChartTooltipContent />} />
                                        <ChartLegend content={<ChartLegendContent />} />
                                        <Bar dataKey={program1.universityName} fill="var(--color-program1)" radius={4} />
                                        <Bar dataKey={program2.universityName} fill="var(--color-program2)" radius={4} />
                                    </BarChart>
                                </ChartContainer>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader><CardTitle>Academic & Admission Metrics</CardTitle><CardDescription>Higher is better.</CardDescription></CardHeader>
                            <CardContent>
                                <ChartContainer config={{}} className="h-80 w-full">
                                    <BarChart data={metricsChartData} accessibilityLayer>
                                        <CartesianGrid vertical={false} />
                                        <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                                        <YAxis tickLine={false} axisLine={false} />
                                        <ChartTooltip content={<ChartTooltipContent />} />
                                        <ChartLegend content={<ChartLegendContent />} />
                                        <Bar dataKey={program1.universityName} fill="var(--color-program1)" radius={4} />
                                        <Bar dataKey={program2.universityName} fill="var(--color-program2)" radius={4} />
                                    </BarChart>
                                </ChartContainer>
                            </CardContent>
                        </Card>
                    </div>
                </section>
                <section>
                    <h2 className="text-3xl font-bold text-center mb-8">Detailed Breakdown</h2>
                    {/* --- FIX: Responsive Table for Mobile --- */}
                    <div className="md:hidden space-y-6">
                        <div className="flex flex-wrap gap-4 text-sm">
                            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-full" style={{backgroundColor: 'var(--color-program1)'}}></div><span>{program1.universityName}</span></div>
                            <div className="flex items-center gap-2"><div className="w-4 h-4 rounded-full" style={{backgroundColor: 'var(--color-program2)'}}></div><span>{program2.universityName}</span></div>
                        </div>
                        {tableData.map(category => (
                            <Card key={category.category}>
                                <CardHeader><CardTitle>{category.category}</CardTitle></CardHeader>
                                <CardContent className="space-y-4">
                                    {category.items.map(item => (
                                        <div key={item.feature}>
                                            <p className="font-semibold text-muted-foreground">{item.feature}</p>
                                            <div className="flex items-center gap-4 mt-2 text-sm">
                                                <div className="flex-1 border-l-4 pl-3" style={{borderColor: 'var(--color-program1)'}}>{item.p1}</div>
                                                <div className="flex-1 border-l-4 pl-3" style={{borderColor: 'var(--color-program2)'}}>{item.p2}</div>
                                            </div>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                    
                    {/* --- FIX: Desktop Table with improved spacing --- */}
                    <Card className="hidden md:block">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-1/3 font-semibold">Feature</TableHead>
                                    <TableHead className="text-center font-semibold text-[var(--color-program1)]">{program1.universityName}</TableHead>
                                    <TableHead className="text-center font-semibold text-[var(--color-program2)]">{program2.universityName}</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {tableData.map(category => (
                                    <React.Fragment key={category.category}>
                                        <TableRow className="bg-muted/30 hover:bg-muted/30"><TableCell colSpan={3} className="font-bold py-3">{category.category}</TableCell></TableRow>
                                        {category.items.map(item => (
                                            <TableRow key={item.feature}>
                                                <TableCell>{item.feature}</TableCell>
                                                <TableCell className="text-center">{item.p1}</TableCell>
                                                <TableCell className="text-center">{item.p2}</TableCell>
                                            </TableRow>
                                        ))}
                                    </React.Fragment>
                                ))}
                            </TableBody>
                        </Table>
                    </Card>
                </section>
            </motion.div>
        )}
      </div>
      <Footer/>
    </div>
  );
}

// --- Reusable Component for each comparison slot ---
const CompareSlot = ({ program, onSelect, onRemove }) => {
    const allPrograms = useQuery(api.programs.getForSearch);
    const [open, setOpen] = useState(false);

    if (program) {
        return (
            <Card className="relative overflow-hidden">
                <Button variant="ghost" size="icon" className="absolute cursor-pointer top-2 right-2 z-10 h-8 w-8 rounded-full bg-background/50" onClick={() => onRemove(program._id)}>
                    <X className="h-4 w-4" />
                </Button>
                <div className="relative w-full h-52">
                    <Image src={program.imageUrl} alt={program.programName} fill className="object-cover" />
                </div>
                <CardHeader>
                    <CardTitle>{program.programName}</CardTitle>
                    <CardDescription>{program.universityName}</CardDescription>
                </CardHeader>
            </Card>
        );
    }

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <div className="flex flex-col items-center justify-center h-full min-h-[288px] border-2 border-dashed rounded-xl cursor-pointer hover:border-primary transition-colors">
                    <Search className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">Search and Select Program</p>
                </div>
            </PopoverTrigger>
            <PopoverContent className="w-[350px] p-0">
                <Command>
                    <CommandInput placeholder="Search for a program..." />
                    <CommandList>
                        <CommandEmpty>No programs found.</CommandEmpty>
                        <CommandGroup>
                            {allPrograms?.map(prog => (
                                <CommandItem
                                    key={prog.id}
                                    value={`${prog.name} ${prog.university}`}
                                    onSelect={() => {
                                        onSelect({id: prog.id, name: prog.name, university: prog.university, imageUrl: prog.imageUrl});
                                        setOpen(false);
                                    }}
                                >
                                    {prog.name}
                                    <span className="text-xs text-muted-foreground ml-2">{prog.university}</span>
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
};
