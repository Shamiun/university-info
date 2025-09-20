'use client'; // This page uses hooks and state, so it must be a client component.

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  University, Globe, DollarSign, ArrowRight, GraduationCap, SlidersHorizontal
} from 'lucide-react';

// --- Shadcn UI Imports ---
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import Navbar from '@/components/Home/Navbar';
import Footer from '@/components/Home/Footer';


// --- Reusable Program Card Component ---
const UniversityProgramCard = ({ program }) => {
  const { name, degree, university, location, cost, imageUrl } = program;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative w-full h-[28rem] rounded-2xl overflow-hidden shadow-lg 
                 transition-all duration-300 hover:shadow-blue-500/30 hover:scale-[1.02]"
    >
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
        style={{ backgroundImage: `url(${imageUrl})` }}
        onError={(e) => { e.target.style.backgroundImage = `url('https://placehold.co/400x600/334155/FFFFFF?text=University')`; }}
      ></div>
      <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>
      <div className="relative flex flex-col justify-end h-full p-6 text-white z-10">
        <div className="mb-4">
          <h3 className="text-2xl font-bold tracking-tight mb-2">{name}</h3>
          <div className="flex items-center gap-2 text-gray-300 mb-2"><University size={16} /><span>{university}</span></div>
          <div className="flex items-center gap-2 text-gray-300"><Globe size={16} /><span>{location}</span></div>
        </div>
        <div className="flex flex-wrap gap-2 mb-5 border-t border-white/20 pt-4">
            <div className="flex items-center gap-1.5 rounded-md bg-black/20 px-2 py-1 text-xs text-gray-200 backdrop-blur-sm border border-white/10"><GraduationCap size={14} /><span>{degree}</span></div>
            <div className="flex items-center gap-1.5 rounded-md bg-black/20 px-2 py-1 text-xs text-gray-200 backdrop-blur-sm border border-white/10"><DollarSign size={14} /><span>{cost}</span></div>
        </div>
        <Button asChild className="w-full transition-all duration-300 hover:gap-3 group-hover:bg-blue-500">
            <a href="#">
                View Program <ArrowRight size={20} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
        </Button>
      </div>
    </motion.div>
  );
};

// --- DUMMY DATA ---
const searchResultsData = [
    { id: 1, name: 'Computer Science', degree: 'Bachelor', university: 'MIT', location: 'USA', cost: '$65,000/year', imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 2, name: 'Data Science', degree: 'Master', university: 'University of Toronto', location: 'USA', cost: '$48,000/year', imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 3, name: 'Artificial Intelligence', degree: 'Ph.D.', university: 'ETH Zurich', location: 'USA', cost: '$2,000/year', imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 4, name: 'Cybersecurity', degree: 'Bachelor', university: 'Imperial College London', location: 'USA', cost: '$40,000/year', imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
];

// --- Reusable Filter Component ---
const FilterControls = ({ tuitionRange, setTuitionRange }) => (
    <div className="space-y-6 p-1">
        <Accordion type="multiple" defaultValue={['tuition', 'degree']}>
            <AccordionItem value="tuition">
                <AccordionTrigger className="text-base font-semibold">Tuition Fee (USD)</AccordionTrigger>
                <AccordionContent className="pt-4">
                    <div className="px-1">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-sm text-muted-foreground">Min: ${tuitionRange[0].toLocaleString()}</span>
                            <span className="text-sm text-muted-foreground">Max: ${tuitionRange[1].toLocaleString()}</span>
                        </div>
                        <Slider
                            defaultValue={[0, 80000]}
                            max={80000}
                            step={1000}
                            value={tuitionRange}
                            onValueChange={setTuitionRange}
                        />
                    </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="degree">
                <AccordionTrigger className="text-base font-semibold">Degree Type</AccordionTrigger>
                <AccordionContent className="space-y-3 pt-2">
                    {['Bachelor', 'Master', 'Ph.D.'].map(degree => (
                        <div key={degree} className="flex items-center space-x-2">
                            <Checkbox id={degree.toLowerCase()} />
                            <Label htmlFor={degree.toLowerCase()} className="font-normal">{degree}</Label>
                        </div>
                    ))}
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    </div>
);


// --- MAIN SEARCH PAGE COMPONENT ---
export default function SearchResultsPage({ params }) {
  const [tuitionRange, setTuitionRange] = useState([0, 80000]);

  const resolvedParams = React.use(params);
  const searchQuery = decodeURIComponent(resolvedParams.searchquery || "your search");

  return (
    <div className="mt-10 pt-5">
      <Navbar/>
      <div className="container mx-auto px-4 py-8">
        
        <header className="mb-8">
          <p className="text-sm text-muted-foreground">Search results for</p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground capitalize">
            {searchQuery.replace(/-/g, ' ')}
          </h1>
        </header>

        <main>
          {/* --- Tabs Component from Shadcn --- */}
          <Tabs defaultValue="programs" className="w-full">
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
              <TabsList>
                <TabsTrigger value="programs">Programs</TabsTrigger>
                <TabsTrigger value="universities">Universities</TabsTrigger>
                <TabsTrigger value="scholarships">Scholarships</TabsTrigger>
              </TabsList>
              
              <div className="flex items-center gap-4 w-full md:w-auto">
                <p className="text-sm text-muted-foreground whitespace-nowrap flex-grow">{searchResultsData.length} results found</p>
                
                {/* --- Filter Button using Dialog --- */}
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="outline" className="flex items-center gap-2 w-full md:w-auto">
                            <SlidersHorizontal size={16} /> Filters
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Filter Results</DialogTitle>
                            <DialogDescription>
                                Refine your search to find the perfect program.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="py-4">
                            <FilterControls tuitionRange={tuitionRange} setTuitionRange={setTuitionRange} />
                        </div>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button className="w-full">Apply Filters</Button>
                            </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
              </div>
            </div>
            
            <TabsContent value="programs">
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <AnimatePresence>
                  {searchResultsData.map(program => (
                    <UniversityProgramCard key={program.id} program={program} />
                  ))}
                </AnimatePresence>
              </motion.div>
            </TabsContent>
            <TabsContent value="universities">
              <div className="text-center py-20 border rounded-lg">
                <h3 className="text-lg font-semibold">University results will be shown here.</h3>
              </div>
            </TabsContent>
            <TabsContent value="scholarships">
              <div className="text-center py-20 border rounded-lg">
                <h3 className="text-lg font-semibold">Scholarship results will be shown here.</h3>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
      <Footer/>
    </div>
  );
}
